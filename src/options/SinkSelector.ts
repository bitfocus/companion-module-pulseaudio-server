import type { CompanionInputFieldMultiDropdown, DropdownChoice } from '@companion-module/base'
import type { PulseAudioSink } from '../models/index.js'

export const generateSinkChoices = (availableSources: PulseAudioSink[]): DropdownChoice<number>[] =>
	availableSources.map(({ index, description }) => ({
		id: index,
		label: description,
	}))

export function generateSinkDropdown(availableSources: PulseAudioSink[]): CompanionInputFieldMultiDropdown<'sinkIDs'> {
	return {
		id: 'sinkIDs',
		type: 'multidropdown',
		label: 'Sinks',
		default: [],
		minSelection: 1,
		choices: generateSinkChoices(availableSources),
	}
}
