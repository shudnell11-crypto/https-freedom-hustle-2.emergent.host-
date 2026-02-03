import requests
import sys
from datetime import datetime
import json

class ExitIntentAPITester:
    def __init__(self, base_url="https://freedom-hustle-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_data": None,
                "error": None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response_data"] = response.json()
                    print(f"   Response: {json.dumps(result['response_data'], indent=2)}")
                except:
                    result["response_data"] = response.text
                    print(f"   Response: {response.text}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    result["error"] = error_data
                    print(f"   Error: {json.dumps(error_data, indent=2)}")
                except:
                    result["error"] = response.text
                    print(f"   Error: {response.text}")

            self.test_results.append(result)
            return success, result.get("response_data", {})

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": None,
                "success": False,
                "response_data": None,
                "error": str(e)
            }
            self.test_results.append(result)
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root",
            "GET",
            "",
            200
        )

    def test_create_email_lead(self, email, source="exit_intent"):
        """Test creating an email lead"""
        success, response = self.run_test(
            f"Create Email Lead - {email}",
            "POST",
            "leads",
            200,
            data={"email": email, "source": source}
        )
        return success, response

    def test_get_email_leads(self):
        """Test getting all email leads"""
        return self.run_test(
            "Get All Email Leads",
            "GET",
            "leads",
            200
        )

    def test_duplicate_email_handling(self, email):
        """Test duplicate email handling"""
        # First submission
        success1, response1 = self.test_create_email_lead(email, "exit_intent")
        
        # Second submission (should handle gracefully)
        success2, response2 = self.test_create_email_lead(email, "exit_intent")
        
        if success1 and success2:
            # Check if both responses have the same ID (indicating duplicate handling)
            if response1.get('id') == response2.get('id'):
                print("✅ Duplicate email handled correctly - same lead returned")
                return True
            else:
                print("⚠️  Duplicate email created new entry - may need review")
                return True
        return False

def main():
    # Setup
    tester = ExitIntentAPITester()
    timestamp = datetime.now().strftime('%H%M%S')
    
    print("🚀 Starting Exit Intent Popup API Tests")
    print("=" * 50)

    # Test 1: API Root
    tester.test_api_root()

    # Test 2: Create email leads with various scenarios
    test_emails = [
        f"test_user_{timestamp}@example.com",
        f"exit_intent_test_{timestamp}@gmail.com",
        "valid.email+tag@domain.co.uk"
    ]

    for email in test_emails:
        tester.test_create_email_lead(email)

    # Test 3: Get all leads
    tester.test_get_email_leads()

    # Test 4: Test duplicate email handling
    duplicate_email = f"duplicate_test_{timestamp}@example.com"
    tester.test_duplicate_email_handling(duplicate_email)

    # Test 5: Test different sources
    tester.test_create_email_lead(f"newsletter_{timestamp}@example.com", "newsletter")
    tester.test_create_email_lead(f"popup_timer_{timestamp}@example.com", "popup_timer")

    # Test 6: Edge cases
    print("\n🧪 Testing Edge Cases...")
    
    # Empty email (should fail)
    tester.run_test(
        "Empty Email (Should Fail)",
        "POST",
        "leads",
        422,  # Validation error expected
        data={"email": "", "source": "exit_intent"}
    )

    # Invalid email format (should fail)
    tester.run_test(
        "Invalid Email Format (Should Fail)",
        "POST",
        "leads",
        422,  # Validation error expected
        data={"email": "invalid-email", "source": "exit_intent"}
    )

    # Missing email field (should fail)
    tester.run_test(
        "Missing Email Field (Should Fail)",
        "POST",
        "leads",
        422,  # Validation error expected
        data={"source": "exit_intent"}
    )

    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed. Check the details above.")
        
        # Print failed tests summary
        failed_tests = [test for test in tester.test_results if not test["success"]]
        if failed_tests:
            print("\n❌ Failed Tests Summary:")
            for test in failed_tests:
                print(f"   - {test['test_name']}: Expected {test['expected_status']}, got {test['actual_status']}")
                if test['error']:
                    print(f"     Error: {test['error']}")
        
        return 1

if __name__ == "__main__":
    sys.exit(main())