export const logRequest = (req, res, next) => {
    console.log(`Request Method: ${req.method}, Request URL: ${req.url}`);
    next();
};

export const logResponse = (req, res, next) => {
    const oldSend = res.send;
    res.send = function (data) {
        console.log(`Response Status: ${res.statusCode}, Response Body: ${data}`);
        oldSend.apply(res, arguments);
    };
    next();
};