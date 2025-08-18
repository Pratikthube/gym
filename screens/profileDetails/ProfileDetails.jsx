
import  { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import AppLogo from '../../components/ui/svg/AppLogo';
import Input from '../../components/ui/input/Input';
import PrimaryButton from '../../components/ui/PrimaryButton';
import DismissKeyboard from '../../components/ui/dismissKeyboard/DismissKeyboard';

function ProfileDetails({navigation}) {
   const [firstName, setFirstName] = useState('');
   const [lastName, setLastName] = useState(''); 
   const [dateOfBirth, setDateOfBirth] = useState('');
   const [email, setEmail] = useState('');
   const [weight, setWeight] = useState('');
   const [height, setHeight] = useState('');

    const generate = () => {
        if(firstName === "" || lastName === "" || weight === "" || height === ""){
            alert("Please fill all fields");
            return;
        }
        // Navigate to next screen or process the data
        console.log("Profile data:", { firstName, lastName, weight, height });
    }

    return (
        <DismissKeyboard>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // or 'height' or 'position'
                style={styles.container}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} // Adjust offset as needed
            >
                <View style={{flex: 1}}>
                    <View>
                        {/* Profile Picture */}
                    </View>
                    <Input
                        label="First Name"
                        value={firstName}
                        onChangeText={setFirstName}
                        keyboardType="default"
                        maxLength={10}
                    />
                    <Input
                        label="Last Name"
                        value={lastName}
                        onChangeText={setLastName}
                        keyboardType="default"
                        maxLength={10}
                    />
                     <Input
                        label="Birth Date"
                        value={dateOfBirth}
                        onChangeText={setDateOfBirth}
                        keyboardType="default"
                        maxLength={10}
                    />
                     <Input
                        label="Email"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="default"
                        maxLength={10}
                    />
                    {/* date of birth */}
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>

                    <Input
                        label="Weight"
                        value={weight}
                        onChangeText={setWeight}
                        keyboardType="decimal-pad"
                        maxLength={10}
                        suffix="Kg."
                        style={{width: "40%", marginRight: 32}}
                        
                    />
                    <Input
                        label="Height"
                        value={height}
                        onChangeText={setHeight}
                        keyboardType="decimal-pad"
                        maxLength={10}
                        suffix="Ft."
                        style={{width: "40%"}}
                    />
                    </View>
                    <PrimaryButton
                        title="Next"
                        onPress={generate}
                        style={{marginTop: "auto", marginBottom: 32}}
                    />
                </View>
            </KeyboardAvoidingView>
        </DismissKeyboard>
    );
}

export default ProfileDetails;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 32,
        backgroundColor: '#fff',
        flex:1
    }
});
