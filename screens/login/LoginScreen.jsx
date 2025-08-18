import  { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import AppLogo from '../../components/ui/svg/AppLogo';
import Input from '../../components/ui/input/Input';
import PrimaryButton from '../../components/ui/PrimaryButton';
import DismissKeyboard from '../../components/ui/dismissKeyboard/DismissKeyboard';

function LoginScreen({navigation}) {
    const [mobile, setMobile] = useState("");

    const generate =() => {
        if(mobile === ""){
            alert("Please enter mobile number");
            return;
        }
        if(mobile==="9527021561"){
            navigation.push("Verify");
        }
    }
    return (
        <DismissKeyboard>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // or 'height' or 'position'
                style={styles.container}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} // Adjust offset as needed
            >
                <View >
                    <View style={{alignItems: 'center', marginBottom: 32}}>
                        <AppLogo width={200} height={200}/>
                    </View>
                    
                    <Input
                        label={"Mobile Number"}
                        value={mobile}
                        onChangeText={setMobile}
                        placeholder="Enter 10 digit mobile number"
                        keyboardType="number-pad"
                        maxLength={10} // Adjust depending on country
                        autoComplete="tel" // For Android autofill
                        textContentType="telephoneNumber" // For iOS autofill
                    />
                    <PrimaryButton
                        title="Generate OTP"
                        onPress={generate}
                    />
                    
                </View>
            </KeyboardAvoidingView>
        </DismissKeyboard>
    );
}

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 48,
    },
});
