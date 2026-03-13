import { StyleSheet, Text, View } from "react-native";

export default function Reminders(){

return(

<View style={styles.container}>

<Text style={styles.title}>Health Reminders</Text>

<Text>💊 Medicine Reminder</Text>
<Text>🩺 Checkup Reminder</Text>
<Text>🪱 Deworming Reminder</Text>
<Text>🍖 Feeding Reminder</Text>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#FFD6E0",
padding:30
},

title:{
fontSize:26,
marginBottom:20
}

});