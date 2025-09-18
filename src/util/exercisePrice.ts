import { BN } from "@coral-xyz/anchor";

export const getExercisePrice = (price: string, exponent: number): string => {

    console.log('[+] price:', price, 'exponent:', exponent);
    if (!price || price === '0') {
        return '0';
    }
    
    const [integerPart, decimalPart = ''] = price.split('.');
    
    if (exponent >= 0) {
        return new BN(integerPart || '0').toString();
    }
    
    const scaleFactor = Math.abs(exponent);
    const integerBN = new BN(integerPart || '0');
    const multiplierBN = new BN(10).pow(new BN(scaleFactor));
    
    let result = integerBN.mul(multiplierBN);
    
    if (decimalPart) {
        const adjustedDecimal = decimalPart.padEnd(scaleFactor, '0').slice(0, scaleFactor);
        const decimalBN = new BN(adjustedDecimal);
        result = result.add(decimalBN);
    }
    
    return result.toString();
}