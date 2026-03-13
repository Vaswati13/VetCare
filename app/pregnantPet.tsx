import { StyleSheet, Text, View } from "react-native";

export default function PregnantPet(){

return(

<View style={styles.container}>

<Text style={styles.title}>Pregnant Pet Care 🤰</Text>

<Text style={styles.info}>
• Nutrition Guide{"\n"}
• Pregnancy Timeline{"\n"}
• Vet Visit Reminder{"\n"}
• Delivery Preparation
</Text>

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
fontSize:30,
marginBottom:20
},

info:{
fontSize:18,
textAlign:"center"
}

});