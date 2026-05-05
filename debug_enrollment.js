// Debug script to test enrollment API
const axios = require('axios');

async function testEnrollment() {
  try {
    const response = await axios.post('http://localhost:8000/api/v1/public/enroll', {
      student_name: "Debug Test Student",
      age: 12,
      gender: "male",
      parent_name: "Debug Test Parent",
      phone: "+1234567890",
      email: "akshat.thakur@cdgi.edu.in",
      branch_id: 1,
      program_id: 1,
      message: "Debug test enrollment message"
    });
    
    console.log('✅ SUCCESS:', response.data);
    console.log('Enrollment ID:', response.data.enrollment_id);
  } catch (error) {
    console.log('❌ ERROR:', error.response?.data || error.message);
  }
}

testEnrollment();
