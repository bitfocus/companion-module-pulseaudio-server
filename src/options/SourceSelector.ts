import type { CompanionInputFieldMultiDropdown, DropdownChoice } from '@companion-module/base'
import type { PulseAudioSource } from '../models/index.js'

export const generateSourceChoices = (availableSources: PulseAudioSource[]): DropdownChoice<number>[] =>
	availableSources.map(({ index, description }) => ({
		id: index,
		label: description,
	}))

export function generateSourceDropdown(
	availableSources: PulseAudioSource[],
): CompanionInputFieldMultiDropdown<'sourceIDs'> {
	return {
		id: 'sourceIDs',
		type: 'multidropdown',
		label: 'Sources',
		default: [],
		minSelection: 1,
		choices: generateSourceChoices(availableSources),
	}
}
