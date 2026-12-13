Attribute VB_Name = "MonthEndAssignment"
Option Explicit

Private Function DateKey(ByVal s As String) As Long
    Dim y As Long, m As Long, d As Long, maxDay As Long
    If Not s Like "20##-##-##" Then Exit Function
    y = CLng(Left$(s, 4))
    m = CLng(Mid$(s, 6, 2))
    d = CLng(Right$(s, 2))
    If m < 1 Or m > 12 Or d < 1 Then Exit Function
    Select Case m
        Case 4, 6, 9, 11
            maxDay = 30
        Case 2
            maxDay = 28
            ' For the stated 2000-2099 range, all years divisible by 4 are leap years.
            If y Mod 4 = 0 Then maxDay = 29
        Case Else
            maxDay = 31
    End Select
    If d <= maxDay Then DateKey = y * 10000 + m * 100 + d
End Function

Private Sub ShowReview(ByVal id As String, ByVal cutoff As Long, ByVal rows As Variant)
    Dim row As Variant, dept As String, endText As String
    Dim firstDay As Long, lastDay As Long, candidates As String
    Dim bad As Boolean, matches As Long, status As String
    For Each row In rows
        dept = CStr(row(0))
        firstDay = DateKey(CStr(row(1)))
        endText = CStr(row(2))
        lastDay = DateKey(endText)
        If dept = "" Or firstDay = 0 Then
            bad = True
        ElseIf endText <> "" And (lastDay = 0 Or lastDay < firstDay) Then
            bad = True
        ElseIf firstDay <= cutoff And (endText = "" Or cutoff <= lastDay) Then
            If matches > 0 Then candidates = candidates & "/"
            candidates = candidates & dept
            matches = matches + 1
        End If
    Next row
    If bad Then
        status = "CHECK_DATA"
    ElseIf matches = 0 Then
        status = "NONE"
    ElseIf matches = 1 Then
        status = "ONE"
    Else
        status = "MULTIPLE"
    End If
    If candidates = "" Then candidates = "-"
    Debug.Print id & " " & status & " " & candidates
End Sub

Public Sub PreviewMonthEnd()
    Const CUTOFF As Long = 20261130
    ShowReview "T01", CUTOFF, Array(Array("A", "2026-09-01", "2026-11-29"), Array("B", "2026-11-30", ""))
    ShowReview "T02", CUTOFF, Array(Array("A", "2026-09-01", "2026-11-30"), Array("B", "2026-11-30", ""))
    ShowReview "T03", CUTOFF, Array(Array("C", "", ""))
    ShowReview "T04", CUTOFF, Array(Array("D", "2026-12-01", ""))
    ShowReview "T05", CUTOFF, Array(Array("E", "2026-09-01", "2026-11-30"))
    ShowReview "T06", CUTOFF, Array(Array("F", "2026-09-01", ""), Array("G", "2026-11-31", ""))
    ShowReview "T07", CUTOFF, Array(Array("H", "2026-11-20", "2026-11-10"))
    ShowReview "T08", CUTOFF, Array()
End Sub
