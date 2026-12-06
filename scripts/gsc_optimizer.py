#!/usr/bin/env python3
"""
BookMeThat - GSC Optimization & Indexing Utility (Service Account Edition)
Uses Service Account for Indexing API and GSC API access.
"""

import os
import sys
import json
import time
from datetime import date, timedelta
from urllib.parse import quote
from google.auth.transport.requests import Request

SERVICE_ACCOUNT_FILE = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
API_KEY = "AIzaSyDu1Ju-GbEagxL-tDC08pGIVulfruQpYbQ"
SITE_URL = "https://www.bookmethat.com"
INDEXING_API_URL = "https://indexing.googleapis.com/v3/urlNotifications:publish"
GSC_SEARCH_ANALYTICS = "https://searchconsole.googleapis.com/webmasters/v3/sites/{site}/searchAnalytics/query"
GSC_SITEMAPS = "https://searchconsole.googleapis.com/webmasters/v3/sites/{site}/sitemaps"

def load_service_account_creds():
    """Load service account credentials from JSON file."""
    with open(SERVICE_ACCOUNT_FILE, 'r') as f:
        creds_data = json.load(f)
    from google.oauth2 import service_account
    creds = service_account.Credentials.from_service_account_info(
        creds_data,
        scopes=[
            "https://www.googleapis.com/auth/webmasters",
            "https://www.googleapis.com/auth/indexing",
            "https://www.googleapis.com/auth/cloud-platform"
        ]
    )
    return creds

def get_access_token():
    """Get access token using service account (with refresh)."""
    creds = load_service_account_creds()
    # Refresh if needed
    creds.refresh(Request())
    return creds.token

def submit_url_for_indexing(url):
    """Submit a URL for indexing via Google Indexing API (service account)."""
    creds = load_service_account_creds()
    # Refresh token before use
    creds.refresh(Request())
    access_token = creds.token
    
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {access_token}"
    }
    
    payload = {
        "url": url,
        "type": "URL_UPDATED"
    }
    
    import urllib.request
    req = urllib.request.Request(
        INDEXING_API_URL,
        data=json.dumps(payload).encode('utf-8'),
        headers=headers,
        method="POST"
    )
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            return {"status": "success", "response": json.loads(response.read().decode('utf-8'))}
    except urllib.error.HTTPError as e:
        return {"status": "error", "code": e.code, "response": e.read().decode('utf-8', errors='ignore')}
    except Exception as e:
        return {"status": "error", "message": str(e)}

def get_gsc_metrics(start_date, end_date, dimension="page", row_limit=250):
    """Get page metrics from GSC API (service account)."""
    site = quote(SITE_URL, safe="")
    url = GSC_SEARCH_ANALYTICS.format(site=site)
    
    access_token = get_access_token()
    
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {access_token}"
    }
    
    body = {
        "startDate": start_date,
        "endDate": end_date,
        "dimensions": [dimension],
        "rowLimit": row_limit,
        "searchType": "web",
        "dataState": "final"
    }
    
    import urllib.request
    req = urllib.request.Request(url, data=json.dumps(body).encode('utf-8'), headers=headers)
    
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode('utf-8'))
    except Exception as e:
        return {"error": str(e), "response": str(e)}

def get_sitemap_status():
    """Get sitemap status from GSC API."""
    site = quote(SITE_URL, safe="")
    url = GSC_SITEMAPS.format(site=site)
    
    access_token = get_access_token()
    
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {access_token}"
    }
    
    import urllib.request
    req = urllib.request.Request(url, headers=headers)
    
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode('utf-8'))
    except Exception as e:
        return {"error": str(e)}

def read_sitemap(sitemap_path):
    """Extract URLs from a sitemap file."""
    urls = []
    if os.path.exists(sitemap_path):
        with open(sitemap_path, 'r', encoding='utf-8') as f:
            content = f.read()
        import re
        locs = re.findall(r'<loc>(.*?)</loc>', content, re.DOTALL)
        for loc in locs:
            if loc.startswith('http'):
                urls.append(loc)
    return urls

def read_urls_from_file(filepath):
    """Read URLs from a file (sitemap.xml or text file)."""
    urls = []
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if it's an XML sitemap
        if '<url>' in content and '<loc>' in content:
            import re
            locs = re.findall(r'<loc>(.*?)</loc>', content, re.DOTALL)
            urls.extend(locs)
        else:
            # Regular text file - read line by line
            with open(filepath, 'r', encoding='utf-8') as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith('#'):
                        urls.append(line)
    return urls

def optimize_indexing():
    """Main optimization function."""
    print("=" * 60)
    print("BookMeThat - GSC Optimization & Indexing")
    print("=" * 60)
    print(f"\nTarget: {SITE_URL}")
    print(f"API Key: {API_KEY[:10]}...{API_KEY[-5:]}")
    print("=" * 60)
    
    # 1. Get current page metrics
    end_date = date.today() - timedelta(days=3)
    start_date = end_date - timedelta(days=27)
    
    print(f"\n--- Page Metrics (28d: {start_date} to {end_date}) ---")
    data = get_gsc_metrics(start_date.isoformat(), end_date.isoformat(), "page", 250)
    
    if "error" in data:
        print(f"Error fetching metrics: {data['error']}")
        return
    
    print(f"\nTotal Impressions: {sum(r['impressions'] for r in data.get('rows', []))}")
    print(f"Total Clicks: {sum(r['clicks'] for r in data.get('rows', []))}")
    
    # Show top pages
    print("\n--- TOP PAGES ---")
    rows = sorted(data.get("rows", []), key=lambda x: -x.get("impressions", 0))
    for row in rows[:30]:
        keys = row.get("keys", [])
        page = keys[0] if isinstance(keys, list) else str(keys)
        print(f"  {page}: {row['impressions']:>5} impr | {row['clicks']:>3} clicks | pos {row['position']:>5.1f} | CTR {row['ctr']*100:.2f}%")
    
    # 2. Get sitemap status
    print("\n--- SITEMAP STATUS ---")
    sitemap_data = get_sitemap_status()
    if "error" not in sitemap_data:
        for sm in sitemap_data.get("sitemap", []):
            print(f"  {sm.get('path')}: {sm.get('indexed')} indexed, {sm.get('errors')} errors")
    
    # 3. Submit all URLs for indexing
    print("\n--- SUBMITTING URLs FOR INDEXING ---")
    urls = read_urls_from_file("public/sitemap.xml")
    if not urls:
        # Try to extract from sitemap file
        urls = read_urls_from_file("dist/sitemap.xml")
    
    print(f"Found {len(urls)} URLs in sitemap")
    
    success = 0
    for i, url in enumerate(urls):
        result = submit_url_for_indexing(url)
        status = result.get("status", "error")
        if status == "success":
            success += 1
        # Extract domain safely
        parts = url.split('/')
        domain = parts[2] if len(parts) > 2 else url
        # Print full error details
        if status == "error":
            error_msg = result.get("response", result.get("message", str(result)))
            print(f"  [{i+1}/{len(urls)}] {domain}: ERROR - {error_msg[:200]}")
        else:
            print(f"  [{i+1}/{len(urls)}] {domain}: SUCCESS")
        
        # Small delay to avoid rate limiting
        import time
        time.sleep(0.5)
    
    print(f"\n=== SUMMARY ===")
    print(f"URLs submitted: {len(urls)}")
    print(f"Success: {success}")
    print(f"Errors: {len(urls) - success}")

def main():
    """Main function with service account check."""
    # Check if service account file exists
    if not os.path.exists(SERVICE_ACCOUNT_FILE):
        print("ERROR: Service account JSON file not found!")
        print(f"Expected at: {SERVICE_ACCOUNT_FILE}")
        print("\nPlease download the service account JSON key from Google Cloud Console:")
        print("1. Go to https://console.cloud.google.com/apis/credentials")
        print("2. Find the service account 'bookmethat@bookmethat-513700.iam.gserviceaccount.com'")
        print("3. Click 'Keys' > 'Add Key' > 'Service account key'")
        print("4. Save the JSON file to: " + SERVICE_ACCOUNT_FILE)
        sys.exit(1)
    
    optimize_indexing()

if __name__ == "__main__":
    main()
