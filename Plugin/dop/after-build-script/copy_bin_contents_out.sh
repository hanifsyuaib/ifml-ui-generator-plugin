#!/bin/bash

# Script for Windows, use Git Bash to run
# For linux script, go to updatesite directory (cd ../ifml.ui.generator.updatesite/)

# This is a workaround script, to move the contents of `bin/` folder inside the compiled .jar package, to the `.jar root`.
# This workaround is needed for now, because if its not done, generating app is broken, because some compiled class is not found.
# The plugin reads class from the `.jar root`, and doesnt find the class if it still inside `bin/` folder.

# Run this script for every file inside `updatesite/plugins/` directory, after build process in Eclipse IDE
# `bash copy_bin_contents_out.sh <path_to_jar_file>`
# e.g: `bash copy_bin_contents_out.sh ../ifml.ui.generator.updatesite/plugins/ifml.ui.generator_<version>.jar`
#      `bash copy_bin_contents_out.sh ../ifml.ui.generator.updatesite/plugins/ifml.ui.generator.ui_<version>.jar

# Check if a JAR file was provided as argument
if [ -z "$1" ]; then
  echo "Usage: $0 <path_to_jar_file>"
  exit 1
fi

JAR_FILE="$1"
TEMP_DIR="temp_jar_extracted"

# Step 1: Extract the JAR file into a temporary directory
mkdir -p "$TEMP_DIR"
unzip "$JAR_FILE" -d "$TEMP_DIR"

# Step 2: Move the contents of the bin/ folder to the parent directory
if [ -d "$TEMP_DIR/bin" ]; then
  cp -r "$TEMP_DIR/bin/"* "$TEMP_DIR/"
else
  echo "Error: 'bin/' directory not found in the JAR file"
  exit 1
fi

# Step 3: Recompress everything back into a JAR file
cd "$TEMP_DIR"
echo "zip -r \"../$JAR_FILE\" ./* -x \"META-INF/MANIFEST.MF"
# jar cvf "$JAR_FILE" -C "$TEMP_DIR/" .
../zip -r "../$JAR_FILE" ./* -x "META-INF/MANIFEST.MF"

# Step 4: Clean up the temporary directory
cd ..
rm -rf "$TEMP_DIR"

echo "Done! The JAR file has been updated (copy bin)."
