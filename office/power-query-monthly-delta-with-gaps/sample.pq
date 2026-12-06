let
    Source = #table(
        type table [月 = date, 使用量 = nullable number],
        {{#date(2026, 1, 1), 120},
         {#date(2026, 3, 1), 135},
         {#date(2026, 4, 1), 180}}
    ),
    Months = List.Transform(Source[月], Date.StartOfMonth),
    Checked = if List.Count(Months) <> List.Count(List.Distinct(Months))
        then error "同じ月の行が複数あります。集計の単位を先に確認してください。"
        else Source,
    Sorted = Table.Sort(Checked, {{"月", Order.Ascending}}),
    Current = Table.ToRows(Sorted),
    Previous = if List.IsEmpty(Current) then {}
        else {null} & List.RemoveLastN(Current, 1),
    Results = List.Transform(List.Zip({Current, Previous}), each
        let
            Now = _{0},
            Before = _{1},
            IsPreviousMonth = if Before = null then false else
                Date.AddMonths(Date.StartOfMonth(Now{0}), -1)
                    = Date.StartOfMonth(Before{0}),
            Delta = if not IsPreviousMonth then null
                else if Now{1} = null or Before{1} = null then null
                else Now{1} - Before{1}
        in {Now{0}, Now{1}, Delta}
    )
in
    Table.FromRows(Results,
        type table [月 = date, 使用量 = nullable number, 前月との差 = nullable number])
