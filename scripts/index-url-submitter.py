#!/usr/bin/env python3
"""
BookMeThat - Index URL Submission Utility
Uses Google Indexing API to submit URLs for faster indexing.
"""

import os
import sys
import json

# Load API key from the user-provided file
API_KEY = os.environ.get("GOOGLE_API_KEY", "")
if not API_KEY:
    sys.exit("ERROR: Set the GOOGLE_API_KEY environment variable before running.")
INDEXING_API_URL = "https://indexing.googleapis.com/v3/urlNotifications:publish"
SITE_URL = "https://www.bookmethat.com"

def submit_url(url):
    """Submit a URL for indexing via Google Indexing API."""
    payload = {
        "url": url,
        "type": "URL_CREATION",
        "operationContext": {
            "siteTag": [SITE_URL]
        }
    }
    
    headers = {
        "Content-Type": "application/json",
        "X-Request-Context": f"bookmethat.com-indexer-{os.urandom(4).hex()}"
    }
    
    import urllib.request
    req = urllib.request.Request(
        INDEXING_API_URL,
        data=json.dumps(payload).encode('utf-8'),
        headers={**headers, "X-Goog-Api-Key": API_KEY},
        method="POST"
    )
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            result = json.loads(response.read().decode('utf-8'))
            return {"status": "success", "response": result}
    except urllib.error.HTTPError as e:
        return {"status": "error", "code": e.code, "response": e.read().decode('utf-8', errors='ignore')}
    except Exception as e:
        return {"status": "error", "message": str(e)}

def submit_urls(urls):
    """Submit multiple URLs for indexing."""
    results = []
    for url in urls:
        result = submit_url(url)
        results.append({"url": url, "result": result})
        status = result["result"]["status"] if "result" in result else "error"
        print(f"  {url}: {status}")
    return results

def read_urls_from_file(filepath):
    """Read URLs from a file."""
    urls = []
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#'):
                    urls.append(line)
    return urls

def read_urls_from_sitemap(sitemap_path):
    """Extract URLs from a sitemap file."""
    urls = []
    if os.path.exists(sitemap_path):
        with open(sitemap_path, 'r', encoding='utf-8') as f:
            content = f.read()
        # Find all <loc>...</loc> entries
        import re
        locs = re.findall(r'<loc>(.*?)</loc>', content, re.DOTALL)
        for loc in locs:
            if loc.startswith('http'):
                urls.append(loc)
    return urls

if __name__ == "__main__":
    print("=" * 60)
    print("BookMeThat URL Indexing Utility")
    print("=" * 60)
    print(f"Target: {SITE_URL}")
    print("GOOGLE_API_KEY configured:", bool(API_KEY))
    print("=" * 60)
    
    # Read URLs from command line argument or default from sitemap
    if len(sys.argv) > 1:
        urls = read_urls_from_file(sys.argv[1])
    else:
        # Try to read from sitemap
        sitemap_paths = [
            "public/sitemap.xml",
            "dist/sitemap.xml",
            "sitemap.xml"
        ]
        urls = []
        for sp in sitemap_paths:
            if os.path.exists(sp):
                urls = read_urls_from_sitemap(sp)
                print(f"Read {len(urls)} URLs from {sp}")
                break
    
    if not urls:
        print("ERROR: No URLs found to submit")
        sys.exit(1)
    
    print(f"\nSubmitting {len(urls)} URLs for indexing...")
    results = submit_urls(urls)
    
    # Summary
    success = sum(1 for r in results if r['result'].get('status') == 'success')
    errors = sum(1 for r in results if r['result'].get('status') == 'error')
    print(f"\n=== SUMMARY ===")
    print(f"Total: {len(urls)}")
    print(f"Success: {success}")
    print(f"Errors: {errors}")
    
    # Save results to file
    with open("indexing_results.json", "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)
    print("\nResults saved to indexing_results.json")
