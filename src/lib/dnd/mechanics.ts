export function abilityModifier(characteristicValue: number): number {
    return Math.floor((characteristicValue - 10) / 2);
}

export function modStr(mod:number): string {
    return mod >= 0 ? `+${mod}` : `-${mod}`;
}