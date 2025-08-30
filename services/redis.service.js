async function redisGet(req, res) {
  try {
    const { key } = req.params;
    console.log("redis get", key);
    const response = await fetch(process.env.REDIS_LAMBDA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "get",
        key,
      }),
    });
    const data = await response.json();
    console.log("redis get res", data);
    if (data.value && typeof data.value === "string") {
      try {
        data.value = JSON.parse(data.value);
      } catch (e) {
        console.error("Failed to parse cached JSON", e);
      }
    }

    res.status(200).json({
      success: true,
      key,
      data: data.value,
    });
  } catch (error) {
    console.error("Redis GET Error:", error);
    res.status(500).json({ success: false, message: "Failed to get data" });
  }
}

async function redisSet(req, res) {
  try {
    const { key } = req.params;
    const { value, expiry } = req.body;
    console.log("redis set", key, value);
    const payload = {
      action: "set",
      key,
      value: JSON.stringify(value),
    };
    if (expiry) {
      payload.expiry = expiry;
    }
    const response = await fetch(process.env.REDIS_LAMBDA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    console.log("redis set res", data);
    if (data.status === "success") {
      res.status(200).json({
        success: true,
        key,
        message: "Value set in cache",
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to set value",
      });
    }
  } catch (error) {
    console.log("Redis set error", error);
    res.status(500).json({
      success: false,
      message: "Failed to set data",
    });
  }
}

//---------- for internal use -----------

async function getRedisValue(key) {
  try {
    const response = await fetch(process.env.REDIS_LAMBDA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "get", key }),
    });
    const data = await response.json();
    if (data.value && typeof data.value === "string") {
      data.value = JSON.parse(data.value);
    }
    return data;
  } catch (error) {
    console.error("Internal Redis GET Error:", error);
    return { success: false, value: null };
  }
}

async function setRedisValue(key, value, expiry) {
  try {
    const payload = { action: "set", key, value: JSON.stringify(value) };
    if (expiry) {
      payload.expiry = expiry;
    }
    const response = await fetch(process.env.REDIS_LAMBDA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data.status === "success";
  } catch (error) {
    console.log("Internal Redis SET Error", error);
    return false;
  }
}

module.exports = {
  redisGet,
  redisSet,
  getRedisValue,
  setRedisValue,
};
