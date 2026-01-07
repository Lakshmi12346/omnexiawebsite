router.post("/download", async (req, res) => {
  const { applicationId, email } = req.body;

  const certificate = await prisma.certificate.findFirst({
    where: {
      certificateId: applicationId,
      email,
    },
  });

  if (!certificate) {
    return res.status(404).json({ error: "Certificate not available" });
  }

  const certDir = "media/certificates";
  const file = fs
    .readdirSync(certDir)
    .find(f => f.includes(certificate.certificateId));

  if (!file) {
    return res.status(404).json({ error: "Certificate file missing" });
  }

  res.download(path.join(certDir, file));
});
