import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Vibration,
} from 'react-native';
import { useAppState } from '../../hooks/useAppState';
import { EmergencyStyles } from '../../styles/screens/EmergencyStyles';

const EmergencyScreen = () => {
  const { 
    user, 
    emergencyAlerts, 
    addEmergencyAlert,
    isDisasterMode,
    toggleDisasterMode,
    isAdmin
  } = useAppState();
  
  const [exitPressCount, setExitPressCount] = useState(0);

  const handleSOS = () => {
    Alert.alert(
      'EMERGENCY SOS',
      'This would broadcast your location and emergency alert to authorities and nearby devices.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'SIMULATE SOS',
          onPress: () => {
            Alert.alert('SOS Simulated', 'Emergency signal would be broadcast. Help is on the way.');
            addEmergencyAlert(
              'SOS SIMULATED', 
              'User activated emergency SOS signal (simulation).'
            );
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleImSafe = () => {
    Alert.alert(
      'I\'m Safe',
      'This would notify your emergency contacts that you are safe.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'CONFIRM SAFE',
          onPress: () => {
            Alert.alert('Safety Confirmed', 'Your contacts would be notified.');
            addEmergencyAlert('Safety Confirmed', 'User confirmed they are safe (simulation).');
          },
        },
      ]
    );
  };

  const handleEmergencyTitlePress = () => {
    // Increment press count and vibrate for feedback
    setExitPressCount(prev => prev + 1);
    Vibration.vibrate(50);
    
    // If pressed 3 times, show exit option
    if (exitPressCount + 1 >= 3) {
      setExitPressCount(0);
      showExitOption();
    }
    
    // Reset counter after 2 seconds
    setTimeout(() => setExitPressCount(0), 2000);
  };

  const showExitOption = () => {
    if (!isAdmin) {
      Alert.alert(
        'Exit Emergency Mode',
        'This is a development feature. Exit emergency mode?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'EXIT',
            onPress: async () => {
              const result = await toggleDisasterMode();
              if (result.success) {
                Alert.alert('Emergency Mode Exited', 'Returning to normal app mode.');
              }
            },
          },
        ]
      );
    }
  };

  return (
    <ScrollView style={EmergencyStyles.container}>
      <View style={EmergencyStyles.header}>
        <TouchableOpacity onLongPress={showExitOption} onPress={handleEmergencyTitlePress}>
          <Text style={EmergencyStyles.emergencyTitle}>🚨 EMERGENCY MODE</Text>
          <Text style={EmergencyStyles.emergencySubtitle}>
            Follow emergency protocols and stay safe
            {!isAdmin && '\n(Long press title for exit option)'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Actions */}
      <View style={EmergencyStyles.actionsContainer}>
        <TouchableOpacity 
          style={EmergencyStyles.sosButton}
          onPress={handleSOS}
        >
          <Text style={EmergencyStyles.sosButtonText}>SOS EMERGENCY</Text>
          <Text style={EmergencyStyles.sosButtonSubtext}>
            Alert authorities and nearby devices
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={EmergencyStyles.safeButton}
          onPress={handleImSafe}
        >
          <Text style={EmergencyStyles.safeButtonText}>I'M SAFE</Text>
          <Text style={EmergencyStyles.safeButtonSubtext}>
            Notify your emergency contacts
          </Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Protocols */}
      <View style={EmergencyStyles.section}>
        <Text style={EmergencyStyles.sectionTitle}>Emergency Protocols</Text>
        
        <TouchableOpacity style={EmergencyStyles.protocolButton}>
          <Text style={EmergencyStyles.protocolText}>📋 View Emergency Procedures</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={EmergencyStyles.protocolButton}>
          <Text style={EmergencyStyles.protocolText}>🗺️ Evacuation Routes</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={EmergencyStyles.protocolButton}>
          <Text style={EmergencyStyles.protocolText}>🏥 Nearest Medical Facilities</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={EmergencyStyles.protocolButton}>
          <Text style={EmergencyStyles.protocolText}>🆘 Emergency Contacts</Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Alerts */}
      {emergencyAlerts.length > 0 && (
        <View style={EmergencyStyles.section}>
          <Text style={EmergencyStyles.sectionTitle}>Emergency Alerts</Text>
          {emergencyAlerts.slice(0, 3).map((alert) => (
            <View key={alert.id} style={EmergencyStyles.alertItem}>
              <Text style={EmergencyStyles.alertTitle}>{alert.title}</Text>
              <Text style={EmergencyStyles.alertMessage}>{alert.message}</Text>
              <Text style={EmergencyStyles.alertTime}>
                {new Date(alert.timestamp).toLocaleTimeString()}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Safety Instructions */}
      <View style={EmergencyStyles.section}>
        <Text style={EmergencyStyles.sectionTitle}>Safety Instructions</Text>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>1</Text>
          <Text style={EmergencyStyles.instructionText}>
            Stay calm and follow official instructions
          </Text>
        </View>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>2</Text>
          <Text style={EmergencyStyles.instructionText}>
            Move to a safe location if necessary
          </Text>
        </View>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>3</Text>
          <Text style={EmergencyStyles.instructionText}>
            Keep your phone charged and with you
          </Text>
        </View>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>4</Text>
          <Text style={EmergencyStyles.instructionText}>
            Listen for updates from authorities
          </Text>
        </View>
      </View>

      {/* Developer Note */}
      {!isAdmin && (
        <View style={EmergencyStyles.section}>
          <Text style={EmergencyStyles.developerNote}>
            💡 Developer Note: Long press the emergency title to exit emergency mode during testing.
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default EmergencyScreen;