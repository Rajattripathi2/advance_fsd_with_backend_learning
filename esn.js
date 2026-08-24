export const isVote = (age) => {
	return typeof age === 'number' && age >= 18
}