// Step 2: Create a utils.ts module with a utility function (e.g., capitalize, logMessage).

function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function toLowerCase(str: string): string {
    return str.toLowerCase();
}

function reverseString(str: string): string {
    return str.split("").reverse().join("");
}

function logMessage(message: string): void {
    console.log(message);
}

function logError(error: string): void {
    console.error(error);
}

export {
    capitalize,
    toLowerCase,
    reverseString,
    logMessage,
    logError,
};
