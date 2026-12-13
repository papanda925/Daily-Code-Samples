# Optional reference implementation. Not executed in PowerShell.
# It uses synthetic name strings only; no filesystem commands.
function Get-NamePlan {
    param(
        [string[]] $Names,
        [hashtable] $DeptFolders,
        [string[]] $ExistingTargets,
        [string] $Month
    )

    $nameRule = [regex]::new('\A([A-Z][0-9]{2})_([0-9]{6})_([0-9]{4})\.[pP][dD][fF]\z')
    $existing = @{}
    foreach ($target in $ExistingTargets) {
        $existing[$target.ToUpperInvariant()] = $true
    }

    $rows = @(foreach ($name in $Names) {
        $parsed = $nameRule.Match($name)
        $target = $null
        $reason = 'NAME'
        if ($parsed.Success) {
            $dept = $parsed.Groups[1].Value
            $period = $parsed.Groups[2].Value
            if (-not $DeptFolders.ContainsKey($dept)) {
                $reason = 'DEPT'
            } elseif ($period -cne $Month) {
                $reason = 'MONTH'
            } else {
                $target = "$($DeptFolders[$dept])/$name"
                $reason = 'CHECK'
            }
        }
        [pscustomobject]@{ Name = $name; Target = $target; Reason = $reason }
    })

    $counts = @{}
    foreach ($row in $rows) {
        if ($row.Reason -cne 'CHECK') { continue }
        $key = $row.Target.ToUpperInvariant()
        if ($counts.ContainsKey($key)) {
            $counts[$key]++
        } else {
            $counts[$key] = 1
        }
    }

    foreach ($row in $rows) {
        if ($row.Reason -ceq 'CHECK') {
            $key = $row.Target.ToUpperInvariant()
            if ($existing.ContainsKey($key)) {
                $row.Reason = 'EXISTS'
            } elseif ($counts[$key] -gt 1) {
                $row.Reason = 'BATCH'
            } else {
                $row.Reason = 'CANDIDATE'
            }
        }
        $row
    }
}

$names = @(
    'A01_202611_0001.pdf'
    'A01_202611_0002.pdf'
    'A01_202611_0002.PDF'
    'B02_202611_0003.pdf'
    'A01-202611-0004.pdf'
    'Z99_202611_0005.pdf'
    'B02_202610_0006.pdf'
    'B02_202611_0007.pdf'
)
$deptFolders = @{ A01 = 'A01'; B02 = 'B02' }
$existing = @('B02/B02_202611_0003.PDF')
$rows = @(Get-NamePlan -Names $names -DeptFolders $deptFolders -ExistingTargets $existing -Month '202611')
$rows | Format-Table Reason, Name, Target -AutoSize
