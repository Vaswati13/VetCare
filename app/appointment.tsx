import { StyleSheet, Text, View } from "react-native";

export default function Appointment(){

return(

<View style={styles.container}>
<Text style={styles.text}>Book Vet Appointment</Text>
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
text:{
fontSize:24
}
});