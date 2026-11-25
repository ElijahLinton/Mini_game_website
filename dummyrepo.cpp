#include <crow.h>
init main(){
    crow:: dummyRepo app;

    CROW ROUTE(app "/")([]()) {
        return "<h1>hello this is what i call the dummy repo press this button</h1>"

        app.port(8080).multithreaded().run();
    }

}