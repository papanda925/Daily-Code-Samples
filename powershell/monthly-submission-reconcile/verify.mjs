function reconcile(expectedCodes, receivedCodes) {
    const normalize = (code) => {
        if (!/^[ ]*[A-Za-z0-9][A-Za-z0-9-]{0,31}[ ]*$/.test(code)) {
            throw new Error("Invalid department code");
        }
        return code.trim().toUpperCase();
    };

    const expected = expectedCodes.map(normalize);
    const received = receivedCodes.map(normalize);
    const expectedSet = new Set(expected);
    const receivedSet = new Set(received);
    if (expected.length === 0 || expectedSet.size !== expected.length) {
        throw new Error("Check the expected department list");
    }

    const missing = expected.filter((code) => !receivedSet.has(code));
    const unknown = [...receivedSet].filter((code) => !expectedSet.has(code)).sort();

    return {
        expected: expected.length,
        matched: expected.length - missing.length,
        missing,
        unknown,
        duplicateReceipts: received.length - receivedSet.size,
    };
}

const expected = ["A01", "B02", "C03"];
const received = ["A01", " c03 ", "C03", "X99"];
console.log("Before B02:", JSON.stringify(reconcile(expected, received)));
console.log("After B02: ", JSON.stringify(reconcile(expected, [...received, "B02"])));
console.log("No receipts:", JSON.stringify(reconcile(expected, [])));

for (const [label, sampleExpected, sampleReceived] of [
    ["Duplicate expected", [...expected, "A01"], received],
    ["Invalid receipt", expected, [...received, "=1+1"]],
]) {
    try {
        reconcile(sampleExpected, sampleReceived);
        throw new Error("A bad input was accepted");
    } catch (error) {
        if (error.message === "A bad input was accepted") throw error;
        console.log(label + ":", error.message);
    }
}
