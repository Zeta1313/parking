import {describe, it, expect} from 'vitest';
import { parkingFee } from './fees';

describe('parkingFee', () => {
    it('is free for 30 minutes', () => {
        expect(parkingFee(30)).toBe(0);
    });

    it('Charges one hour for 60 minutes', () => {
        expect(parkingFee(60)).toBe(3);
    });

    it('Charges for each started hour', () => {
        expect(parkingFee(61)).toBe(6);
    });

    it('Never charges more than 20', () => {
        expect(parkingFee(601)).toBe(20);
    });

});