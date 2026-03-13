import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function AI(){

const [question,setQuestion]=useState("");

return(

<View style={styles.container}>

<Text style={styles.title}>AI Pet Assistant 🤖</Text>

<TextInput
style={styles.input}
placeholder="Ask about pet health..."
value={question}
onChangeText={setQuestion}
/>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#FFD6E0",
alignItems:"center",
justifyContent:"center"
},

title:{
fontSize:28,
marginBottom:20
},

input:{
width:"80%",
backgroundColor:"white",
padding:15,
borderRadius:10
}

});