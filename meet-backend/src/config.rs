use std::env;

#[derive(Clone, Debug)]
pub struct Config {
    pub port: u16,
    pub livekit_url: String,
    pub api_key: String,
    pub api_secret: String,
}

impl Config {
    pub fn from_env() -> Self {
        let port = env::var("PORT")
            .ok()
            .and_then(|p| p.parse::<u16>().ok())
            .unwrap_or(3000);

        let livekit_url = env::var("LIVEKIT_URL")
            .unwrap_or_else(|_| "ws://localhost:7880".to_string());

        let api_key = env::var("LIVEKIT_API_KEY")
            .unwrap_or_else(|_| "devkey".to_string());

        let api_secret = env::var("LIVEKIT_API_SECRET")
            .unwrap_or_else(|_| "secret".to_string());

        Self {
            port,
            livekit_url,
            api_key,
            api_secret,
        }
    }
}
