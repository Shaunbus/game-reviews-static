using System.Text.Json;

namespace MetaImporter
{
    internal class JsonUtilities
    {
        public void WriteToFile(object obj)
        {
            var options = new JsonSerializerOptions
            {
                WriteIndented = true,
                IndentCharacter = ' ',
                IndentSize = 4
            };

            string jsonString = JsonSerializer.Serialize(obj, options);
            string filePath = "reviews.json";
            File.WriteAllText(filePath, jsonString);
            System.Console.WriteLine($"Writing to {filePath}!");
        }
    }
}
