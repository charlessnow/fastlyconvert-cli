# FastlyConvert CLI

A simple command-line tool to convert and compress videos using [FastlyConvert](https://www.fastlyconvert.com/).

## Features

- **MKV to MP4** - Convert MKV videos to MP4 format for better compatibility
- **Video Compression** - Reduce video file size while maintaining quality
- **Video to GIF** - Create animated GIFs from video clips
- **PDF to Word** - Convert PDF documents to editable Word files

## Installation

```bash
npm install -g fastlyconvert-cli
```

Or use npx without installing:

```bash
npx fastlyconvert-cli <command> [options]
```

## Usage

### Convert MKV to MP4

```bash
fastlyconvert mkv-to-mp4 input.mkv -o output.mp4
```

### Compress Video

```bash
fastlyconvert compress input.mp4 -o compressed.mp4 --quality medium
```

Quality options: `low`, `medium`, `high`

### Convert Video to GIF

```bash
fastlyconvert video-to-gif input.mp4 -o output.gif --fps 15 --width 480
```

Options:
- `--fps` - Frame rate (default: 15)
- `--width` - Output width in pixels (default: 480)
- `--start` - Start time in seconds (default: 0)
- `--duration` - Duration in seconds (default: 5)

### Convert PDF to Word

```bash
fastlyconvert pdf-to-word input.pdf -o output.docx
```

## Examples

### Compress a large video for WhatsApp

```bash
fastlyconvert compress vacation.mp4 -o vacation-small.mp4 --quality medium
```

### Create a reaction GIF

```bash
fastlyconvert video-to-gif funny-moment.mp4 -o reaction.gif --start 10 --duration 3
```

### Convert anime MKV for TV playback

```bash
fastlyconvert mkv-to-mp4 anime-episode.mkv -o anime-episode.mp4
```

## Online Version

For a browser-based experience with no installation required, visit:

- [MKV to MP4 Converter](https://www.fastlyconvert.com/mkv-to-mp4)
- [Video Compressor](https://www.fastlyconvert.com/video-compressor)
- [Video to GIF](https://www.fastlyconvert.com/video-to-gif)
- [PDF to Word](https://www.fastlyconvert.com/pdf-to-word)

All tools are available at [FastlyConvert.com](https://www.fastlyconvert.com/)

## How It Works

This CLI tool provides a convenient command-line interface that connects to [FastlyConvert](https://www.fastlyconvert.com/) services. Your files are processed securely and are not stored permanently on our servers.

## Requirements

- Node.js 16 or higher
- Internet connection

## License

MIT

## Links

- Website: [https://www.fastlyconvert.com/](https://www.fastlyconvert.com/)
- Issues: [https://github.com/user/fastlyconvert-cli/issues](https://github.com/user/fastlyconvert-cli/issues)
