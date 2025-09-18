export const fieldToArray = (str: string,length: number = 32): number[] => {
    if (!str) {
        return [];
    }
    return Array.from(new TextEncoder().encode(str.padEnd(length, '\0')));
}

export const arrayToString = (bytes: number[]): string => {
    if (!Array.isArray(bytes)) {
        return String(bytes);
    }
    const nonZeroBytes = bytes.filter(byte => byte !== 0);
    return String.fromCharCode(...nonZeroBytes);
}

export const hexField64ToArray = (hexStr: string): number[] => {
    if (!hexStr) {
        return [];
    }
    const cleanHex = hexStr.startsWith('0x') ? hexStr.slice(2) : hexStr;
    const paddedHex = cleanHex.padEnd(128, '0');
    const bytes: number[] = [];
    for (let i = 0; i < paddedHex.length; i += 2) {
        bytes.push(parseInt(paddedHex.substring(i, i + 2), 16));
    }
    return bytes;
}

export const array64ToHexField = (bytes: number[]): string => {
    if (!Array.isArray(bytes)) {
        return String(bytes);
    }
    const hex = bytes.map(byte => byte.toString(16).padStart(2, '0')).join('');
    return "0x" + hex;
}
