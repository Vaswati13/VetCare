import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Pet(){

  return(
    <View style={styles.container}>

      <Text style={styles.title}>Add Pet Profile 🐾</Text>

      <TextInput
        style={styles.input}
        placeholder="Pet Name"
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Pet Type"
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Pet Age"
        placeholderTextColor="#999"
      />

    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:20
  },

  title:{
    fontSize:26,
    marginBottom:25,
    textAlign:"center"
  },

  input:{
    borderWidth:1,
    borderColor:"#ccc",
    padding:12,
    marginBottom:15,
    borderRadius:10
  }

})