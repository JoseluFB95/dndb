import { isNumber } from '#lib/utils/utils.ts';

export function abilityModifier(characteristicValue: number): number {
    return Math.floor((characteristicValue - 10) / 2);
}

export function modStr(mod:number): string {
    return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function formatSpellCastingTime(time:string, ritual:number):string {
    if(!isNumber(time)) return time;
    else {
        return time + ' min' + (ritual == 1 ? ' o ritual' : '');
    } 
}

export function formatRange(range:string):string {
    if(!isNumber(range)) return range;
    else {
        const rangeTile:number = Number(range)/3;
        return range + ' m / ' + rangeTile + ' casillas';
    };
}

export function formatSpellDuration(time:number, concentration: number):string {

    let formatted = '';

    if(time == -2)
        formatted += 'Especial';
    else if(time == -1)
        formatted += 'Hasta que sea disipado';
    else if(time == 0)
        formatted += 'Instantáneo';
    else if(time < 60)
        formatted += time + ' min';
    else if(time < 1440)
        formatted += time/60 + ' h';
    else 
        formatted += time/1440 + ' d';

    if(concentration == 1) formatted += ' (focus)';
    
    return formatted
}

export function formatSpellRequirements(verbal:number, somatic: number, material: string | null):string{
    let components:string[] = [];
    if(verbal == 1) components.push('Verbal');
    if(somatic == 1) components.push('Somático');
    if(material) components.push(material);

    return components.join(' + ');
}