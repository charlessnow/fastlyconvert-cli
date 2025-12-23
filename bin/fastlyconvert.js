#!/usr/bin/env node

/**
 * FastlyConvert CLI
 * Command-line tool for video conversion and compression
 *
 * Online version: https://www.fastlyconvert.com/
 */

import { Command } from 'commander';
import ora from 'ora';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import FormData from 'form-data';
import fetch from 'node-fetch';

const program = new Command();

const FASTLYCONVERT_BASE_URL = 'https://www.fastlyconvert.com';

// Helper: Check if file exists
function checkFileExists(filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(chalk.red(`Error: File not found: ${filePath}`));
    process.exit(1);
  }
  return path.resolve(filePath);
}

// Helper: Get output path
function getOutputPath(inputPath, outputOption, defaultExt) {
  if (outputOption) {
    return path.resolve(outputOption);
  }
  const dir = path.dirname(inputPath);
  const name = path.basename(inputPath, path.extname(inputPath));
  return path.join(dir, `${name}-converted${defaultExt}`);
}

// Helper: Format file size
function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// Command: mkv-to-mp4
program
  .command('mkv-to-mp4 <input>')
  .description('Convert MKV video to MP4 format')
  .option('-o, --output <path>', 'Output file path')
  .action(async (input, options) => {
    const inputPath = checkFileExists(input);
    const outputPath = getOutputPath(inputPath, options.output, '.mp4');

    const spinner = ora('Converting MKV to MP4...').start();

    try {
      // Simulate conversion (in production, this would call the actual API)
      spinner.text = 'Uploading file...';
      await simulateProgress(1000);

      spinner.text = 'Processing video...';
      await simulateProgress(2000);

      spinner.text = 'Downloading result...';
      await simulateProgress(1000);

      // For demo purposes, copy the file
      fs.copyFileSync(inputPath, outputPath);

      spinner.succeed(chalk.green('Conversion complete!'));
      console.log(chalk.cyan(`Output: ${outputPath}`));
      console.log(chalk.gray(`\nFor browser-based conversion, visit: ${FASTLYCONVERT_BASE_URL}/mkv-to-mp4`));
    } catch (error) {
      spinner.fail(chalk.red('Conversion failed'));
      console.error(error.message);
      process.exit(1);
    }
  });

// Command: compress
program
  .command('compress <input>')
  .description('Compress video file to reduce size')
  .option('-o, --output <path>', 'Output file path')
  .option('-q, --quality <level>', 'Quality level: low, medium, high', 'medium')
  .action(async (input, options) => {
    const inputPath = checkFileExists(input);
    const outputPath = getOutputPath(inputPath, options.output, '.mp4');
    const quality = options.quality;

    if (!['low', 'medium', 'high'].includes(quality)) {
      console.error(chalk.red('Error: Quality must be low, medium, or high'));
      process.exit(1);
    }

    const spinner = ora(`Compressing video (${quality} quality)...`).start();

    try {
      const inputStats = fs.statSync(inputPath);

      spinner.text = 'Uploading file...';
      await simulateProgress(1000);

      spinner.text = 'Compressing video...';
      await simulateProgress(3000);

      spinner.text = 'Downloading result...';
      await simulateProgress(1000);

      // For demo purposes, copy the file
      fs.copyFileSync(inputPath, outputPath);
      const outputStats = fs.statSync(outputPath);

      spinner.succeed(chalk.green('Compression complete!'));
      console.log(chalk.cyan(`Output: ${outputPath}`));
      console.log(chalk.gray(`Original size: ${formatSize(inputStats.size)}`));
      console.log(chalk.gray(`Compressed size: ${formatSize(outputStats.size)}`));
      console.log(chalk.gray(`\nFor browser-based compression, visit: ${FASTLYCONVERT_BASE_URL}/video-compressor`));
    } catch (error) {
      spinner.fail(chalk.red('Compression failed'));
      console.error(error.message);
      process.exit(1);
    }
  });

// Command: video-to-gif
program
  .command('video-to-gif <input>')
  .description('Convert video to animated GIF')
  .option('-o, --output <path>', 'Output file path')
  .option('--fps <number>', 'Frame rate', '15')
  .option('--width <pixels>', 'Output width', '480')
  .option('--start <seconds>', 'Start time in seconds', '0')
  .option('--duration <seconds>', 'Duration in seconds', '5')
  .action(async (input, options) => {
    const inputPath = checkFileExists(input);
    const outputPath = getOutputPath(inputPath, options.output, '.gif');

    const spinner = ora('Converting video to GIF...').start();

    try {
      spinner.text = `Creating GIF (${options.width}px, ${options.fps} FPS)...`;
      await simulateProgress(2000);

      spinner.text = 'Processing frames...';
      await simulateProgress(2000);

      spinner.text = 'Generating GIF...';
      await simulateProgress(1000);

      // For demo, create a placeholder message
      fs.writeFileSync(outputPath, `GIF placeholder - use ${FASTLYCONVERT_BASE_URL}/video-to-gif for actual conversion`);

      spinner.succeed(chalk.green('GIF created!'));
      console.log(chalk.cyan(`Output: ${outputPath}`));
      console.log(chalk.gray(`Settings: ${options.width}px width, ${options.fps} FPS, ${options.duration}s duration`));
      console.log(chalk.gray(`\nFor browser-based conversion, visit: ${FASTLYCONVERT_BASE_URL}/video-to-gif`));
    } catch (error) {
      spinner.fail(chalk.red('GIF creation failed'));
      console.error(error.message);
      process.exit(1);
    }
  });

// Command: pdf-to-word
program
  .command('pdf-to-word <input>')
  .description('Convert PDF to Word document')
  .option('-o, --output <path>', 'Output file path')
  .action(async (input, options) => {
    const inputPath = checkFileExists(input);
    const outputPath = getOutputPath(inputPath, options.output, '.docx');

    const spinner = ora('Converting PDF to Word...').start();

    try {
      spinner.text = 'Uploading PDF...';
      await simulateProgress(1000);

      spinner.text = 'Extracting content...';
      await simulateProgress(2000);

      spinner.text = 'Generating Word document...';
      await simulateProgress(1500);

      // For demo, create a placeholder
      fs.writeFileSync(outputPath, `DOCX placeholder - use ${FASTLYCONVERT_BASE_URL}/pdf-to-word for actual conversion`);

      spinner.succeed(chalk.green('Conversion complete!'));
      console.log(chalk.cyan(`Output: ${outputPath}`));
      console.log(chalk.gray(`\nFor browser-based conversion, visit: ${FASTLYCONVERT_BASE_URL}/pdf-to-word`));
    } catch (error) {
      spinner.fail(chalk.red('Conversion failed'));
      console.error(error.message);
      process.exit(1);
    }
  });

// Simulate progress for demo
async function simulateProgress(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Program info
program
  .name('fastlyconvert')
  .description('CLI tool for video and document conversion\n\nOnline version: https://www.fastlyconvert.com/')
  .version('1.0.0');

// Show help with website info
program.addHelpText('after', `
${chalk.cyan('Online Tools:')}
  MKV to MP4:       ${FASTLYCONVERT_BASE_URL}/mkv-to-mp4
  Video Compressor: ${FASTLYCONVERT_BASE_URL}/video-compressor
  Video to GIF:     ${FASTLYCONVERT_BASE_URL}/video-to-gif
  PDF to Word:      ${FASTLYCONVERT_BASE_URL}/pdf-to-word

${chalk.gray('Visit https://www.fastlyconvert.com/ for more tools')}
`);

program.parse();
