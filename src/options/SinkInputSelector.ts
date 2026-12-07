import type { CompanionInputFieldMultiDropdown, DropdownChoice } from '@companion-module/base'
import type { PulseAudioSinkInput } from '../models/index.js'

export const generateSinkInputChoices = (sinkInputs: PulseAudioSinkInput[]): DropdownChoice<string>[] =>
	sinkInputs.map(({ properties: { media, application } }) => ({
		id: application.name,
		label: `${media.name} (${application.name})`,
	}))

export function generateSinkInputDropdown(
	sinkInputs: PulseAudioSinkInput[],
): CompanionInputFieldMultiDropdown<'sinkInputApplicationNames'> {
	return {
		id: 'sinkInputApplicationNames',
		type: 'multidropdown',
		label: 'Sink Inputs',
		default: [],
		minSelection: 1,
		choices: generateSinkInputChoices(sinkInputs),
	}
}
