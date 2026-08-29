use axum::{
    extract::State,
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use livekit_api::access_token::{AccessToken, VideoGrants};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use crate::config::Config;

#[derive(Debug, Deserialize)]
pub struct TokenRequest {
    pub room_name: String,
    pub participant_name: String,
    pub identity: Option<String>,
}

#[derive(Debug, Serialize)]
pub struct TokenResponse {
    pub token: String,
    pub livekit_url: String,
}

#[derive(Debug, Serialize)]
pub struct ErrorResponse {
    pub error: String,
}

pub async fn create_token(
    State(config): State<Arc<Config>>,
    Json(payload): Json<TokenRequest>,
) -> Result<Json<TokenResponse>, Response> {
    let room_name = payload.room_name.trim();
    let participant_name = payload.participant_name.trim();

    if room_name.is_empty() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                error: "Room name cannot be empty".to_string(),
            }),
        )
            .into_response());
    }

    if participant_name.is_empty() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                error: "Participant name cannot be empty".to_string(),
            }),
        )
            .into_response());
    }

    let identity = payload
        .identity
        .filter(|id| !id.trim().is_empty())
        .unwrap_or_else(|| {
            format!("{}_{}", participant_name.to_lowercase().replace(' ', "_"), rand_suffix())
        });

    let mut grants = VideoGrants::default();
    grants.room_join = true;
    grants.room = room_name.to_string();
    grants.can_publish = true;
    grants.can_subscribe = true;

    let token_result = AccessToken::with_api_key(&config.api_key, &config.api_secret)
        .with_identity(&identity)
        .with_name(participant_name)
        .with_grants(grants)
        .to_jwt();

    match token_result {
        Ok(token) => Ok(Json(TokenResponse {
            token,
            livekit_url: config.livekit_url.clone(),
        })),
        Err(err) => {
            tracing::error!("Failed to generate token: {:?}", err);
            Err((
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(ErrorResponse {
                    error: format!("Failed to generate token: {}", err),
                }),
            )
                .into_response())
        }
    }
}

fn rand_suffix() -> String {
    use std::time::{SystemTime, UNIX_EPOCH};
    let ms = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .subsec_nanos();
    format!("{:04x}", ms % 0xFFFF)
}
