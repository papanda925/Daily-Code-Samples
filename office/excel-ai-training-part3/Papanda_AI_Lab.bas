Attribute VB_Name = "PapandaAILab"
Option Explicit
Private Function HasSheet(n As String) As Boolean
 Dim s As Worksheet
 For Each s In ThisWorkbook.Worksheets
 If s.Name = n Then HasSheet = True
 Next
End Function
Public Sub SetupAILab()
 Dim s As Worksheet, h As Worksheet, i As Long, a As Variant, b As Variant
 If HasSheet("AI_Lab") Or HasSheet("AI_History") Then MsgBox "Sheet exists": Exit Sub
 Set s = ThisWorkbook.Worksheets.Add: s.Name = "AI_Lab"
 Set h = ThisWorkbook.Worksheets.Add: h.Name = "AI_History"
 s.Range("A1:D1").Value = Array("Model", "Intercept", "Pages weight", "Defects weight")
 s.Range("A2") = "A": s.Range("A3") = "B"
 s.Range("A5") = "Mean pages": s.Range("A6") = "Epochs"
 s.Range("A8:D8").Value = Array("Pages", "Defects", "Prediction A", "Prediction B")
 s.Range("A9:B9").Value = Array(30, 1)
 s.Range("A12:C12").Value = Array("Pages", "Defects", "Minutes")
 a = Array(10, 10, 20, 20, 40, 40): b = Array(1, 5, 1, 5, 1, 5)
 For i = 0 To 5
 s.Cells(i + 13, 1) = a(i): s.Cells(i + 13, 2) = b(i): s.Cells(i + 13, 3) = 10 + a(i) + 10 * b(i)
 Next
 s.Columns("A:D").AutoFit: h.Columns("A:H").ColumnWidth = 18
 ResetLab
 s.Activate
End Sub
Public Sub ResetLab()
 Dim s As Worksheet, h As Worksheet
 Set s = ThisWorkbook.Worksheets("AI_Lab"): Set h = ThisWorkbook.Worksheets("AI_History")
 If Application.Count(s.Range("A13:C18")) <> 18 Then MsgBox "Numeric data required": Exit Sub
 s.Range("B2:D3") = 0: s.Range("B5") = Application.Average(s.Range("A13:A18")): s.Range("B6") = 0
 h.Cells.ClearContents
 h.Range("A1:H1").Value = Array("Epoch", "RMSE A", "RMSE B", "A intercept", "A pages", "B intercept", "B pages", "B defects")
 RecordLab s, h
 PredictLab
End Sub
Public Sub LearnOnce()
 TrainLab 1
End Sub
Public Sub LearnTen()
 TrainLab 10
End Sub
Public Sub LearnHundred()
 TrainLab 100
End Sub
Private Sub TrainLab(ByVal epochs As Long)
 Dim s As Worksheet, h As Worksheet, d As Variant, w As Variant, g(1 To 2, 1 To 3) As Double
 Dim i As Long, j As Long, k As Long, m As Long, x As Double, z As Double, e As Double
 Set s = ThisWorkbook.Worksheets("AI_Lab"): Set h = ThisWorkbook.Worksheets("AI_History")
 If Application.Count(s.Range("A13:C18")) <> 18 Then MsgBox "Numeric data required": Exit Sub
 d = s.Range("A13:C18").Value2: w = s.Range("B2:D3").Value2
 For k = 1 To epochs
 Erase g
 For i = 1 To 6
 x = (d(i, 1) - s.Range("B5").Value2) / 10: z = (d(i, 2) - 3) / 2
 For m = 1 To 2
 e = w(m, 1) + w(m, 2) * x - d(i, 3)
 If m = 2 Then e = e + w(m, 3) * z
 g(m, 1) = g(m, 1) + e: g(m, 2) = g(m, 2) + e * x
 If m = 2 Then g(m, 3) = g(m, 3) + e * z
 Next m
 Next i
 For m = 1 To 2
 For j = 1 To 3
 w(m, j) = w(m, j) - 0.1 * g(m, j) / 6
 Next j
 Next m
 s.Range("B2:D3").Value2 = w: s.Range("B6") = s.Range("B6").Value2 + 1
 RecordLab s, h
 Next k
 PredictLab
End Sub
Private Sub RecordLab(s As Worksheet, h As Worksheet)
 Dim i As Long, r As Long, x As Double, z As Double, a As Double, b As Double, y As Double
 For i = 13 To 18
 x = (s.Cells(i, 1).Value2 - s.Range("B5").Value2) / 10: z = (s.Cells(i, 2).Value2 - 3) / 2: y = s.Cells(i, 3).Value2
 a = a + (s.Range("B2").Value2 + s.Range("C2").Value2 * x - y) ^ 2
 b = b + (s.Range("B3").Value2 + s.Range("C3").Value2 * x + s.Range("D3").Value2 * z - y) ^ 2
 Next i
 r = h.Cells(h.Rows.Count, 1).End(xlUp).Row + 1
 h.Cells(r, 1).Resize(1, 8).Value = Array(s.Range("B6").Value2, Sqr(a / 6), Sqr(b / 6), s.Range("B2").Value2, s.Range("C2").Value2, s.Range("B3").Value2, s.Range("C3").Value2, s.Range("D3").Value2)
End Sub
Public Sub PredictLab()
 Dim s As Worksheet, x As Double, z As Double
 Set s = ThisWorkbook.Worksheets("AI_Lab")
 If Application.Count(s.Range("A9:B9")) <> 2 Then
 s.Range("C9:D9").ClearContents
 MsgBox "Numeric inputs required": Exit Sub
 End If
 x = (s.Range("A9").Value2 - s.Range("B5").Value2) / 10: z = (s.Range("B9").Value2 - 3) / 2
 s.Range("C9") = s.Range("B2").Value2 + s.Range("C2").Value2 * x
 s.Range("D9") = s.Range("B3").Value2 + s.Range("C3").Value2 * x + s.Range("D3").Value2 * z
End Sub
Public Sub SetupWordLab()
 Dim s As Worksheet, i As Long
 If HasSheet("AI_Words") Then MsgBox "Sheet exists": Exit Sub
 Set s = ThisWorkbook.Worksheets.Add: s.Name = "AI_Words"
 s.Range("A1:D1").Value = Array("Input ID", "4", "5", "6")
 For i = 1 To 3
 s.Cells(i + 1, 1) = i
 s.Cells(i + 5, 1) = i: s.Cells(i + 5, 2) = i + 3
 s.Cells(i + 8, 1) = i: s.Cells(i + 8, 2) = i + 3
 Next i
 s.Range("A5:B5").Value = Array("Training input ID", "Target ID")
 s.Range("A13:D13").Value = Array("Input ID", "P(4)", "P(5)", "P(6)")
 s.Range("A14") = 1
 s.Range("F1:G1").Value = Array("ID", "Token")
 For i = 1 To 6: s.Cells(i + 1, 6) = i: Next
 s.Range("G2") = ChrW(&H671D): s.Range("G3") = ChrW(&H663C): s.Range("G4") = ChrW(&H591C)
 s.Range("G5") = ChrW(&H304A) & ChrW(&H306F) & ChrW(&H3088) & ChrW(&H3046)
 s.Range("G6") = ChrW(&H3053) & ChrW(&H3093) & ChrW(&H306B) & ChrW(&H3061) & ChrW(&H306F)
 s.Range("G7") = ChrW(&H3053) & ChrW(&H3093) & ChrW(&H3070) & ChrW(&H3093) & ChrW(&H306F)
 s.Columns("A:G").AutoFit
 ResetWords
 s.Activate
End Sub
Public Sub ResetWords()
 Dim s As Worksheet
 Set s = ThisWorkbook.Worksheets("AI_Words")
 s.Range("B2:D4") = 0
 PredictWords
End Sub
Private Function ValidID(v As Variant, lo As Long, hi As Long) As Boolean
 If IsError(v) Or IsEmpty(v) Then Exit Function
 If Not IsNumeric(v) Then Exit Function
 If CDbl(v) < lo Or CDbl(v) > hi Then Exit Function
 ValidID = (CDbl(v) = Fix(CDbl(v)))
End Function
Public Sub LearnWords()
 Dim s As Worksheet, i As Long, a As Variant, b As Variant
 Set s = ThisWorkbook.Worksheets("AI_Words")
 For i = 6 To 11
 a = s.Cells(i, 1).Value2: b = s.Cells(i, 2).Value2
 If Not ValidID(a, 1, 3) Or Not ValidID(b, 4, 6) Then MsgBox "Invalid training ID": Exit Sub
 Next i
 For i = 6 To 11
 a = s.Cells(i, 1).Value2: b = s.Cells(i, 2).Value2
 s.Cells(a + 1, b - 2) = s.Cells(a + 1, b - 2).Value2 + 1
 Next i
 PredictWords
End Sub
Public Sub PredictWords()
 Dim s As Worksheet, a As Variant, j As Long, total As Double
 Set s = ThisWorkbook.Worksheets("AI_Words")
 a = s.Range("A14").Value2
 If Not ValidID(a, 1, 3) Then
 s.Range("B14:D14,B16").ClearContents
 MsgBox "Unknown input ID": Exit Sub
 End If
 total = Application.Sum(s.Cells(a + 1, 2).Resize(1, 3)) + 3
 For j = 2 To 4
 s.Cells(14, j) = (s.Cells(a + 1, j).Value2 + 1) / total
 Next j
 s.Range("B14:D14").NumberFormat = "0.0%"
 s.Range("A16") = "Selected reply"
 j = 2
 If s.Cells(14, 3).Value2 > s.Cells(14, j).Value2 Then j = 3
 If s.Cells(14, 4).Value2 > s.Cells(14, j).Value2 Then j = 4
 s.Range("B16").Value2 = s.Cells(j + 3, 7).Value2
End Sub
