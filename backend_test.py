import requests
import sys
import json
from datetime import datetime

class SkinAssessmentAPITester:
    def __init__(self, base_url="https://skinsights.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test_name": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASSED" if success else "❌ FAILED"
        print(f"{status} - {name}")
        if details:
            print(f"   Details: {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    details = f"Status: {response.status_code}, Response: {json.dumps(response_data, indent=2)[:200]}..."
                except:
                    details = f"Status: {response.status_code}, Response: {response.text[:200]}..."
            else:
                details = f"Expected {expected_status}, got {response.status_code}. Response: {response.text[:200]}..."

            self.log_test(name, success, details)
            return success, response.json() if success and response.content else {}

        except Exception as e:
            details = f"Error: {str(e)}"
            self.log_test(name, False, details)
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )

    def test_body_parts_endpoint(self):
        """Test body parts endpoint"""
        success, response = self.run_test(
            "Get Body Parts",
            "GET",
            "body-parts",
            200
        )
        
        if success:
            # Validate response structure
            if isinstance(response, list) and len(response) > 0:
                required_fields = ['id', 'name', 'subregions']
                first_item = response[0]
                
                if all(field in first_item for field in required_fields):
                    self.log_test("Body Parts Response Structure", True, f"Found {len(response)} body parts with correct structure")
                    
                    # Check for expected body parts
                    expected_parts = ['hand', 'face', 'arm', 'leg', 'torso', 'foot']
                    found_parts = [part['id'] for part in response]
                    missing_parts = [part for part in expected_parts if part not in found_parts]
                    
                    if not missing_parts:
                        self.log_test("Body Parts Content", True, f"All expected body parts found: {found_parts}")
                    else:
                        self.log_test("Body Parts Content", False, f"Missing body parts: {missing_parts}")
                else:
                    self.log_test("Body Parts Response Structure", False, f"Missing required fields: {required_fields}")
            else:
                self.log_test("Body Parts Response Structure", False, "Response is not a valid list or is empty")
        
        return success, response

    def test_lesion_types_endpoint(self):
        """Test lesion types endpoint"""
        success, response = self.run_test(
            "Get Lesion Types",
            "GET",
            "lesion-types",
            200
        )
        
        if success:
            # Validate response structure
            if isinstance(response, list) and len(response) > 0:
                required_fields = ['id', 'name', 'description']
                first_item = response[0]
                
                if all(field in first_item for field in required_fields):
                    self.log_test("Lesion Types Response Structure", True, f"Found {len(response)} lesion types with correct structure")
                    
                    # Check for some expected lesion types
                    expected_types = ['macule', 'patch', 'papule', 'plaque', 'nodule']
                    found_types = [lesion['id'] for lesion in response]
                    found_expected = [t for t in expected_types if t in found_types]
                    
                    if len(found_expected) >= 3:
                        self.log_test("Lesion Types Content", True, f"Found expected lesion types: {found_expected}")
                    else:
                        self.log_test("Lesion Types Content", False, f"Only found {len(found_expected)} expected lesion types")
                else:
                    self.log_test("Lesion Types Response Structure", False, f"Missing required fields: {required_fields}")
            else:
                self.log_test("Lesion Types Response Structure", False, "Response is not a valid list or is empty")
        
        return success, response

    def test_assessment_endpoint(self):
        """Test assessment creation endpoint"""
        # Test data
        assessment_data = {
            "body_part": "hand",
            "subregion": "Palm",
            "lesion_count": 3,
            "lesion_types": ["macule", "papule"],
            "additional_symptoms": []
        }
        
        success, response = self.run_test(
            "Create Assessment",
            "POST",
            "assess",
            200,
            data=assessment_data
        )
        
        if success:
            # Validate response structure
            required_fields = ['id', 'assessment_data', 'possible_conditions', 'confidence_level', 'disclaimer']
            
            if all(field in response for field in required_fields):
                self.log_test("Assessment Response Structure", True, "All required fields present")
                
                # Check confidence level
                valid_confidence_levels = ['High', 'Moderate', 'Low']
                if response['confidence_level'] in valid_confidence_levels:
                    self.log_test("Assessment Confidence Level", True, f"Valid confidence level: {response['confidence_level']}")
                else:
                    self.log_test("Assessment Confidence Level", False, f"Invalid confidence level: {response['confidence_level']}")
                
                # Check possible conditions
                conditions = response.get('possible_conditions', [])
                if isinstance(conditions, list):
                    if len(conditions) > 0:
                        condition = conditions[0]
                        condition_fields = ['id', 'name', 'description', 'severity', 'recommendations']
                        if all(field in condition for field in condition_fields):
                            self.log_test("Assessment Conditions Structure", True, f"Found {len(conditions)} conditions with correct structure")
                        else:
                            self.log_test("Assessment Conditions Structure", False, "Condition missing required fields")
                    else:
                        self.log_test("Assessment Conditions Structure", True, "No conditions returned (valid scenario)")
                else:
                    self.log_test("Assessment Conditions Structure", False, "Conditions is not a list")
            else:
                missing_fields = [field for field in required_fields if field not in response]
                self.log_test("Assessment Response Structure", False, f"Missing required fields: {missing_fields}")
        
        return success, response

    def test_invalid_assessment(self):
        """Test assessment with invalid data"""
        # Test with missing required fields
        invalid_data = {
            "body_part": "hand",
            # Missing subregion, lesion_count, lesion_types
        }
        
        success, response = self.run_test(
            "Invalid Assessment Data",
            "POST",
            "assess",
            422,  # Expecting validation error
            data=invalid_data
        )
        
        return success, response

    def test_assessments_history_endpoint(self):
        """Test getting assessments history"""
        success, response = self.run_test(
            "Get Assessments History",
            "GET",
            "assessments",
            200
        )
        
        if success:
            if isinstance(response, list):
                self.log_test("Assessments History Structure", True, f"Found {len(response)} assessments in history")
            else:
                self.log_test("Assessments History Structure", False, "Response is not a list")
        
        return success, response

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Skin Assessment API Tests")
        print(f"📍 Base URL: {self.base_url}")
        print("=" * 60)

        # Test all endpoints
        self.test_root_endpoint()
        self.test_body_parts_endpoint()
        self.test_lesion_types_endpoint()
        self.test_assessment_endpoint()
        self.test_invalid_assessment()
        self.test_assessments_history_endpoint()

        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return 1

    def get_test_report(self):
        """Get detailed test report"""
        return {
            "summary": {
                "total_tests": self.tests_run,
                "passed_tests": self.tests_passed,
                "failed_tests": self.tests_run - self.tests_passed,
                "success_rate": f"{(self.tests_passed/self.tests_run)*100:.1f}%" if self.tests_run > 0 else "0%"
            },
            "test_results": self.test_results
        }

def main():
    tester = SkinAssessmentAPITester()
    exit_code = tester.run_all_tests()
    
    # Save detailed report
    report = tester.get_test_report()
    with open('/app/backend_test_report.json', 'w') as f:
        json.dump(report, f, indent=2)
    
    print(f"\n📄 Detailed report saved to: /app/backend_test_report.json")
    return exit_code

if __name__ == "__main__":
    sys.exit(main())