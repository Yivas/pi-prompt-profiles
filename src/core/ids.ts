export const MAX_ID_LENGTH = 64;

/**
 * Binding ids never become file names, and the generated ones join a profile
 * id, a provider and a model id, which easily passes 64 characters.
 */
export const MAX_BINDING_ID_LENGTH = 128;

/**
 * Ids are used as file names, so they must not contain path separators,
 * traversal segments or leading dots.
 */
const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export function isSafeId(id: string, maxLength = MAX_ID_LENGTH): boolean {
	return (
		id.length > 0 &&
		id.length <= maxLength &&
		ID_PATTERN.test(id) &&
		!id.includes("..")
	);
}
