class Video {
    constructor(title, uploader, time) {
        this.title = title;
        this.uploader = uploader;
        this.time = time;
    }

    watch() {
        return `${this.uploader} watched all ${this.time} of ${this.title}!`;
    }
}
const videos = [
    {
        title: "JavaScript Course",
        uploader: "Aymane",
        time: 120
    },
    {
        title: "Python Course",
        uploader: "John",
        time: 300
    },
    {
        title: "React Course",
        uploader: "Sara",
        time: 180
    },
    {
        title: "Flutter Course",
        uploader: "Ali",
        time: 250
    },
    {
        title: "Java Course",
        uploader: "Emma",
        time: 400
    }
];

// Première instance
const video1 = new Video("JavaScript Course", "Aymane", 120);

console.log(video1.watch());

// Deuxième instance
const video2 = new Video("Python Course", "John", 300);
const videoInstances = [];

videos.forEach((video) => {
    const newVideo = new Video(
        video.title,
        video.uploader,
        video.time
    );

    videoInstances.push(newVideo);
});
console.log(video2.watch());
videoInstances.forEach((video) => {
    console.log(video.watch());
});