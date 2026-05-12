use tracing_subscriber::{fmt, EnvFilter};
use tracing_appender::{non_blocking, rolling};
use std::path::Path;

pub fn init_logging(log_dir: &Path) -> tracing_appender::non_blocking::WorkerGuard {
    let file_appender = rolling::daily(log_dir, "app.log");
    let (non_blocking, guard) = non_blocking(file_appender);

    tracing_subscriber::registry()
        .with(EnvFilter::from_default_env())
        .with(
            fmt::layer()
                .json()
                .with_span_events(fmt::format::FmtSpan::CLOSE)
                .with_current_span(true)
                .with_timer(fmt::time::UtcTime::rfc_3339())
                .with_writer(non_blocking)
                .with_ansi(false)
        )
        .init();

    guard
}