import type { CompanionInputFieldMultiDropdown, DropdownChoice } from '@companion-module/base'
import type { PulseAudioSinkInput } from '../models/index.js'

export const generateSinkInputChoices = (sinkInputs: PulseAudioSinkInput[]): DropdownChoice<number>[] =>
	sinkInputs.map(({ index, properties: { media, application } }) => ({
		id: index,
		label: `${media.name} (${application.name})`,
	}))

export function generateSinkInputDropdown(
	sinkInputs: PulseAudioSinkInput[],
): CompanionInputFieldMultiDropdown<'sinkInputs'> {
	return {
		id: 'sinkInputs',
		type: 'multidropdown',
		label: 'Sink Inputs',
		default: [],
		minSelection: 1,
		choices: generateSinkInputChoices(sinkInputs),
	}
}
