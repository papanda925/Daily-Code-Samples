& {
    $ErrorActionPreference = 'Stop'

    function Read-DeptCodes([string]$Path) {
        $lines = @(Get-Content -LiteralPath $Path -Encoding utf8)
        if ($lines.Count -lt 1 -or $lines[0] -cnotin @('DeptCode', '"DeptCode"')) {
            throw "Expected one column named DeptCode: $Path"
        }

        # This exercise accepts one code per line: A–Z, a–z, 0–9 and hyphens.
        for ($i = 1; $i -lt $lines.Count; $i++) {
            if ($lines[$i] -cnotmatch '^(?:[ ]*[A-Za-z0-9][A-Za-z0-9-]{0,31}[ ]*|"[ ]*[A-Za-z0-9][A-Za-z0-9-]{0,31}[ ]*")$') {
                throw ("Invalid code or column in {0}, line {1}" -f $Path, ($i + 1))
            }
        }

        Import-Csv -LiteralPath $Path -Encoding utf8 |
            ForEach-Object { $_.DeptCode.Trim().ToUpperInvariant() }
    }

    function Write-CodeCsv([string]$Path, [string[]]$Codes) {
        if ($Codes.Count -eq 0) {
            'DeptCode' | Set-Content -LiteralPath $Path -Encoding utf8BOM
            return
        }

        $Codes |
            ForEach-Object { [pscustomobject]@{ DeptCode = $_ } } |
            Export-Csv -LiteralPath $Path -Encoding utf8BOM -NoTypeInformation -NoClobber
    }

    try {
        $base = (Get-Location).Path
        Write-Host '1/3 Read and validate input'
        $expected = @(Read-DeptCodes (Join-Path $base 'expected.csv'))
        $received = @(Read-DeptCodes (Join-Path $base 'received.csv'))
        if ($expected.Count -eq 0) { throw 'No expected departments; check expected.csv' }

        $expectedSet = [System.Collections.Generic.HashSet[string]]::new()
        foreach ($code in $expected) {
            if (-not $expectedSet.Add($code)) { throw "Duplicate code in expected.csv: $code" }
        }

        Write-Host '2/3 Compare department codes'
        $receivedSet = [System.Collections.Generic.HashSet[string]]::new()
        $duplicateCount = 0
        foreach ($code in $received) {
            if (-not $receivedSet.Add($code)) { $duplicateCount++ }
        }

        $missing = @($expected | Where-Object { -not $receivedSet.Contains($_) })
        $unknown = @($receivedSet | Where-Object { -not $expectedSet.Contains($_) } | Sort-Object)
        $matchedCount = $expected.Count - $missing.Count

        Write-Host '3/3 Write reports in a new folder'
        $name = 'result-' + [guid]::NewGuid().ToString('N')
        $result = (New-Item -ItemType Directory -Path $base -Name $name).FullName
        Write-CodeCsv -Path (Join-Path $result 'unsubmitted.csv') -Codes $missing
        Write-CodeCsv -Path (Join-Path $result 'unknown.csv') -Codes $unknown

        Write-Host ('Expected={0}; Matched={1}; Missing={2}; Unknown={3}; Duplicate receipt rows={4}' -f
            $expected.Count, $matchedCount, $missing.Count, $unknown.Count, $duplicateCount)
        Write-Host "Saved: $result"
    }
    catch {
        Write-Warning ("Stopped: {0}" -f $_.Exception.Message)
        Write-Warning 'If a result folder was created during this run, do not use its partial reports.'
    }
}
