import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SOS(){

const callVet = ()=>{
Linking.openURL("tel:9876543210");
}

return(

<View style={styles.container}>

<Text style={styles.title}>Emergency SOS</Text>

<TouchableOpacity style={styles.button} onPress={callVet}>
<Text style={styles.text}>Call Vet</Text>
</TouchableOpacity>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#FFD6E0"
},

title:{
fontSize:30,
marginBottom:30
},

button:{
backgroundColor:"red",
padding:20,
borderRadius:12
},

text:{
color:"white",
fontSize:18
}

});