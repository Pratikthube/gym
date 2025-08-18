
import  { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import AppLogo from '../../components/ui/svg/AppLogo';
import Input from '../../components/ui/input/Input';
import PrimaryButton from '../../components/ui/PrimaryButton';
import DismissKeyboard from '../../components/ui/dismissKeyboard/DismissKeyboard';

export default function OTPScreen({setIsLoggedIn}) {
    const [otp, setOtp] = useState('');
    
    const onVerify =() => {
        if(otp=== '123456'){
            setIsLoggedIn(true);

            // storeTokens();  
        }else{
            alert('Invalid OTP');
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
                        label={"ENTER OTP"}
                        value={otp}
                        onChangeText={setOtp}
                        placeholder="Enter OTP send to your mobile number"
                        keyboardType="number-pad"
                        maxLength={6} // Adjust depending on country
                        autoComplete="one-time-code" // For Android autofill
                        textContentType="numeric" // For iOS autofill
                    />
                    <PrimaryButton
                        title="Verify OTP"
                        onPress={onVerify}
                    />
                    
                </View>
            </KeyboardAvoidingView>
        </DismissKeyboard>
    )
}


const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 48,
    },
});
