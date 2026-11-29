import{ dummyRepo} from '../dummy-repo/dummyrepofront.js'
#includepath <crow.h>
init main(){
    crow:: dummyRepo app;

    httplib::Server svr;

    // Serve your HTML page
    svr.Get("/", [](const httplib::Request&, httplib::Response& res) {
        // In a real app, read this from your index.html file
        res.set_content(R"(
            <dummyRepo onclick="fetch('/click', {method:'POST'}).then(r=>r.text()).then(alert)">
                Click Me
            </button>
        )", "text/html");
    });

    // Handle the button click in C++
    svr.Post("/click", [](const httplib::Request&, httplib::Response& res) {
        std::cout << "Button was clicked on the webpage!" << std::endl;
        res.set_content("Hello from C++!", "text/plain");
    });

    std::cout << "Server running at http://localhost:8080\n";
    svr.listen("0.0.0.0", 8080);

    }
}