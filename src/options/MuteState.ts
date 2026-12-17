import { CompanionInputFieldCheckbox } from '@companion-module/base'

const muteStateOption: CompanionInputFieldCheckbox<'muteState'> = {
	id: 'muteState',
	type: 'checkbox',
	label: 'Set Muted',
	default: true,
}

export default muteStateOption
