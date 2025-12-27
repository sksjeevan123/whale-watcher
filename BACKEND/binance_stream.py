import os
import certifi

# 🔐 FORCE Python + aiohttp + requests to use certifi
os.environ["SSL_CERT_FILE"] = certifi.where()
os.environ["REQUESTS_CA_BUNDLE"] = certifi.where()

from binance import ThreadedWebsocketManager

def handle_message(msg):
    print(msg)

def main():
    print("Starting Binance WebSocket...")

    twm = ThreadedWebsocketManager()
    twm.start()

    twm.start_symbol_ticker_socket(
        symbol="BTCUSDT",
        callback=handle_message
    )

    input("Press ENTER to stop...\n")
    twm.stop()

if __name__ == "__main__":
    main()
