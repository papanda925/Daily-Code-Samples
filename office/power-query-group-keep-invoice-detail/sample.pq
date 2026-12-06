let
    Source = #table(
        type table [取引先=text, 請求番号=text, 金額=Int64.Type],
        {
            {"A商事", "請求001", 12000},
            {"B工業", "請求002", 15000},
            {"A商事", "請求003", 8000},
            {"C物産", "請求004", 9500},
            {"B工業", "請求005", 5000}
        }
    ),
    Grouped = Table.Group(Source, {"取引先"}, {
        {"合計金額", each List.Sum([金額]), Int64.Type},
        {"件数", each Table.RowCount(_), Int64.Type},
        {"明細", each _, type table}
    }),
    Result = Table.Sort(Grouped, {{"取引先", Order.Ascending}})
in
    Result
