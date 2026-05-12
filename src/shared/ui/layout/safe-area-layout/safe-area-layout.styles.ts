import { StyleSheet } from 'react-native'

type StyleProps = {
  paddingHorizontal?: number
  paddingVertical?: number
  maxWidth?: number
}

export const getStyles = ({
  paddingHorizontal,
  paddingVertical,
  maxWidth,
}: StyleProps) => {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    container: {
      flex: 1,
      paddingHorizontal: paddingHorizontal ?? 0,
      paddingVertical: paddingVertical ?? 0,
      width: '100%',
      maxWidth: maxWidth ?? undefined,
      alignSelf: maxWidth ? 'center' : 'stretch',
    },
  })
}
