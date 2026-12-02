# CHARVI Device Activation Website

1. `index.html`, `style.css`, `app.js` একই static hosting folder-এ রাখুন।
2. পেজে deployed Master Admin API URL লিখুন, যেমন `https://your-service.onrender.com`।
3. Device ID ও one-time activation password দিন।
4. Native Android app-এর ক্ষেত্রে Website-এর browser-generated ID ব্যবহার করবেন না; Android app-এর ভেতর থেকে activate করুন, যাতে app-এর Device ID bind হয়।
5. Code প্রথম সফল activation-এ এক device-এ bind হয়, মেয়াদ নেই, এবং অন্য device-এ ব্যবহার করা যায় না। Owner Admin reset করলে পুনরায় ব্যবহারযোগ্য হতে পারে।

Browser-এর activation token localStorage-এ রাখা হয় না। Android app activation Website থেকে আলাদা এবং সরাসরি Master API-তে যায়।
