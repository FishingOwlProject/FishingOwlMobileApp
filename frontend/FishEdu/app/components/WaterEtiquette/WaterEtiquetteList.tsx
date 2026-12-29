
import { WaterEtiquetteResponse } from "@/app/api/waterEtiquette"
import { FlatList, StyleSheet } from "react-native"
import WaterEtiquetteListElement from "./WaterEtiquetteListElement"

type LocalProps = {
  tips: WaterEtiquetteResponse[]
}

export default function WaterEtiquetteList({ tips }: LocalProps) {
  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={tips}
      renderItem={({ item, index }) => (
        <WaterEtiquetteListElement
          waterEtiquette={item}
          number={index + 1}
        />
      )}
      keyExtractor={tip => String(tip.id)}
      showsVerticalScrollIndicator={false}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    gap: 14,
    paddingBottom: 24,
  },
})
