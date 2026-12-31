# The small picture model (for telephones)

SDXS-512-DreamShaper by IDKiro, https://huggingface.co/IDKiro/sdxs-512-dreamshaper (from DreamShaper 8 by Lykon), licence CreativeML Open RAIL++-M, see LICENSE.md. The use restrictions in Attachment A of that licence apply to everybody who uses these files or passes them on.

Changed for ZKMAP Studio: taken from the ONNX files of https://huggingface.co/skillsafeai/sdxs-512-dreamshaper-onnx-webgpu (commit b23bf8f4f809a0beb6d095bf52b5854e0b66caef), calculation in float32, weights rounded to 7 bits per channel, packed with gzip and cut into parts of 32 MB. The decoder is TAESD (MIT), one folder up.
