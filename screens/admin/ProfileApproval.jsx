
import  { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import AppLogo from '../../components/ui/svg/AppLogo';
import Input from '../../components/ui/input/Input';
import PrimaryButton from '../../components/ui/PrimaryButton';
import DismissKeyboard from '../../components/ui/dismissKeyboard/DismissKeyboard';

function ProfileApproval({navigation, firstName, lastName}) {
   const [startDate, setStartDate] = useState('');
   const [endDate, setEndDate] = useState('');

    const approve = () => {
        if(startDate === "" || endDate === ""){
            alert("Please fill all fields");
            return;
        }
        // Navigate to next screen or process the data
        console.log("Profile data:", { startDate, endDate});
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
                        label="Start Date"
                        value={startDate}
                        onChangeText={setStartDate}
                        keyboardType="default"
                        maxLength={10}
                    />
                    <Input
                        label="End Date"
                        value={endDate}
                        onChangeText={setEndDate}
                        keyboardType="default"
                        maxLength={10}
                    />
                     

                    <PrimaryButton
                        title="Approve"
                        onPress={approve}
                        style={{marginTop: "auto", marginBottom: 32}}
                    />
                </View>
            </KeyboardAvoidingView>
        </DismissKeyboard>
    );
}

export default ProfileApproval;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 32,
        backgroundColor: '#fff',
        flex:1
    }
});
