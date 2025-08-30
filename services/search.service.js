const LAMBDA_URL = process.env.OS_LAMBDA_URL;

async function parseLambdaResponse(response) { //helper fn to resolve undefined type error
    const lambdaData = await response.json();
    return lambdaData && typeof lambdaData.body === "string"
    ? JSON.parse(lambdaData.body)
    : lambdaData.body || lambdaData;
}


async function osBulkIndex(req, res) {
    try {
        const { index, documents} = req.body;
        console.log("BulkIndex request for index", index);
        const response = await fetch(LAMBDA_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                operation: "bulkIndex",
                index,
                body: documents,
            }),
        });
        if(!response.ok){
            const errorBody = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorBody}`);
        }
        const data = await response.json();
        console.log("bulkIndex response:", data);
        res.status(200).json({ success: true, data });
    } catch (error) {
        console.error("Bulk index failed:", error);
        res.status(500).json({
            success: false,
            message: "Failed to perform bulk index"
        });
    }
}

async function osSearch(req, res) {
    try {
        const { index, query } = req.body;
        console.log("search request for index:", index, "with query:", query);
        const response = await fetch(LAMBDA_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({
                operation: "search",
                index,
                body: query,
            }),
        });
        if(!response.ok){
            throw new Error(`HTTP error status: ${response.status}`);
        }
        const lambdaData = await response.json();
        const osResponse = lambdaData.body;
        const hits = osResponse.hits?.hits || osResponse?.body?.hits?.hits || [];
        const results = hits.map((hit) => {
            const src = hit._source || {};
            return {
                _id: hit._id,
                id: src.id,
                npi: src.npi || "",
                firstName: src.user?.firstName || src.firstName || "",
                lastName: src.user?.lastName || src.lastName || "",
                user: src.user || {},
                state: src.state || "",
                city: src.city || "",
                specialization: src.specialization,
            };
        });
        const totalItems = osResponse.hits?.total?.value || 0;
        const totalPages = Math.ceil(totalItems / 12); // itemsperpage
        console.log("search rsult:", results, totalItems, totalPages);
        res.status(200).json({success: true, data: { results, totalItems, totalPages}});
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to perform search"
        });
    }
}
async function osIndex(req, res) {
    try {
        const { index, document, id } = req.body;
        console.log("index request for index:", index);
        const payload = {
            operation: "index",
            index,
            body: document,
        };
        if(id){
            payload.id = id;
        }
        const response = await fetch(LAMBDA_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (!response.ok) {
            throw new Error(`HTTP error status: ${response.status}`);
        }

        const result = await parseLambdaResponse(response);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Index error:", error);
        res.status(500).json({ success: false, message: "Failed to index document" });
    }
}

async function osGet(req, res) {
    try {
        const { index, id } = req.body;
        console.log("get request for index:", index, "with id:", id);
        const response = await fetch(LAMBDA_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                operation: "get",
                index,
                id,
        }),
    });

    if (!response.ok) {
        throw new Error(`HTTP error status: ${response.status}`);
    }

    const result = await parseLambdaResponse(response);
    res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Get error:", error);
        res.status(500).json({ success: false, message: "Failed to get document" });
    }
}

async function osDelete(req, res) {
    try {
        const { index, id } = req.body;
        console.log("delete request for index:", index, "with id:", id);
        const response = await fetch(LAMBDA_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                operation: "delete",
                index,
                id,
        }),
    });

    try {
        if (!response.ok) {
        throw new Error(`HTTP error status: ${response.status}`);
    }
    } catch (error) {
        console.error(error);
    }

    const result = await parseLambdaResponse(response);
    res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Delete error:", error);
        res.status(500).json({ success: false, message: "Failed to delete document" });
    }
}

module.exports = {
    osBulkIndex,
    osSearch,
    osIndex,
    osGet,
    osDelete,
};