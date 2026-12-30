export const missionActions = [
  {
    id: 'jam-signal',
    label: 'JAM SIGNAL',
    briefingLine: 'Flood the outbound channel before the alarm can call for backup.',
    operatorHint: 'Block the alarm relay',
  },
  {
    id: 'cut-power',
    label: 'CUT POWER',
    briefingLine: 'Black out the west-wing camera grid and clear the approach.',
    operatorHint: 'Black out the camera grid',
  },
  {
    id: 'bypass-vault',
    label: 'BYPASS VAULT',
    briefingLine: 'Decode the access lock and open the secure archive.',
    operatorHint: 'Crack the archive lock',
  },
  {
    id: 'extract-data',
    label: 'EXTRACT DATA',
    briefingLine: 'Copy the intel drive and get the payload out clean.',
    operatorHint: 'Secure the intel drive',
  },
]

export const mission = {
  name: 'Blackout Protocol',
  briefing: 'An alarm relay is warming up inside the secure archive. Coordinate the entry, secure the intel, and get out before the window closes.',
  sequence: ['jam-signal', 'cut-power', 'bypass-vault', 'extract-data'],
}