import { StyleSheet, Text, View } from "react-native";

export default function Vaccine(){

return(

<View style={styles.container}>
<Text style={styles.text}>Vaccine Reminder Page</Text>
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