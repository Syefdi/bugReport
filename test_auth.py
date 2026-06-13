"""
Script for testing authentication
Run: python test_auth.py
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_register():
    """Test register endpoint"""
    print("\n=== Testing Register ===")
    
    url = f"{BASE_URL}/api/auth/register"
    payload = {
        "username": "testuser123",
        "password": "password123"
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        
        if response.status_code == 201:
            print("✅ Register successful!")
            return True
        else:
            print("❌ Register failed!")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def test_login():
    """Test login endpoint"""
    print("\n=== Testing Login ===")
    
    url = f"{BASE_URL}/api/auth/login"
    payload = {
        "username": "testuser123",
        "password": "password123"
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        
        if response.status_code == 200:
            print("✅ Login successful!")
            
            # Check cookie
            if 'session_token' in response.cookies:
                print(f"✅ Session cookie: {response.cookies['session_token'][:20]}...")
            else:
                print("⚠️  Warning: No session cookie found!")
            
            return True
        else:
            print("❌ Login failed!")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def test_get_me(session_token=None):
    """Test /me endpoint"""
    print("\n=== Testing Get Current User ===")
    
    url = f"{BASE_URL}/api/auth/me"
    cookies = {'session_token': session_token} if session_token else None
    
    try:
        response = requests.get(url, cookies=cookies)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        
        if response.status_code == 200:
            print("✅ Get user successful!")
            return True
        else:
            print("❌ Get user failed!")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def check_server():
    """Check if server is running"""
    print("=== Checking Server Status ===")
    
    try:
        response = requests.get(f"{BASE_URL}/docs")
        if response.status_code == 200:
            print("✅ Server is running!")
            return True
        else:
            print("⚠️  Server responded but status is not OK")
            return False
    except Exception as e:
        print(f"❌ Server is not running: {e}")
        print("\nStart server with: uvicorn app.main:app --reload")
        return False


def main():
    """Main test function"""
    print("=" * 50)
    print("AUTHENTICATION TESTING SCRIPT")
    print("=" * 50)
    
    # Check server first
    if not check_server():
        return
    
    # Test register
    test_register()
    
    # Test login
    test_login()
    
    print("\n" + "=" * 50)
    print("Testing completed!")
    print("=" * 50)


if __name__ == "__main__":
    main()
