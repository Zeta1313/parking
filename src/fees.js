export const HOURLY_RATE = 3;
export const DAILY_MAX = 20;
const GRACE_MINUTES = 30;

export function parkingFee(minutes) {
	if (minutes <= GRACE_MINUTES) {
		return 0;
	}
	const hours = Math.ceil(minutes / 60);
	return Math.min(hours * HOURLY_RATE, DAILY_MAX);
}
