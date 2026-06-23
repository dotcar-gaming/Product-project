const { ImageKit, toFile } = require('@imagekit/nodejs')

async function uploadFile(buffer) {

    const imageKit = new ImageKit({
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY
    });

    const result = await imageKit.files.upload({
        file: await toFile(buffer, "image.jpg"),
        fileName: "image.jpg"
    })

    return result
    
}

module.exports = uploadFile
