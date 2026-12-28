let
    Source = #table(
        type table [明細ID = text, 元金額 = nullable text],
        {
            {"INV-01", "12000"}, {"INV-02", "未確認"},
            {"INV-03", "8500"}, {"INV-04", "0"}
        }
    ),
    Digits = {"0".."9"},
    Classify = (raw as nullable text) as record =>
        let
            t = if raw = null then "" else Text.Trim(raw)
        in
            if t = "" then
                [数値金額 = null, 理由 = "金額の記入なし"]
            else if Text.Length(t) > 9 or Text.Select(t, Digits) <> t then
                [数値金額 = null, 理由 = "半角整数9桁以下の取り決め外"]
            else
                let parsed = try Number.FromText(t, "ja-JP")
                in if parsed[HasError] then
                    [数値金額 = null, 理由 = "金額の変換に失敗"]
                else
                    [数値金額 = parsed[Value], 理由 = null],
    Judged = Table.AddColumn(Source, "点検", each Classify([元金額]), type record),
    Result = Table.ExpandRecordColumn(Judged, "点検", {"数値金額", "理由"}),
    Accepted = Table.SelectRows(Result, each [理由] = null),
    Review = Table.SelectRows(Result, each [理由] <> null),
    ValidCount = Table.RowCount(Accepted),
    Summary = #table(
        type table [確定件数 = number, 要確認件数 = number, 確定分合計 = nullable number],
        {{ValidCount, Table.RowCount(Review),
          if ValidCount = 0 then null else List.Sum(Accepted[数値金額])}}
    )
in
    [確定明細 = Accepted, 要確認明細 = Review, 集計 = Summary]
